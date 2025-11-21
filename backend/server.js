const express = require('express');
const cors = require('cors');
const { KendraClient, RetrieveCommand } = require('@aws-sdk/client-kendra');
const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// AWS clients
const kendraClient = new KendraClient({ region: 'us-east-1' });
const bedrockClient = new BedrockRuntimeClient({ region: 'us-east-1' });
const dynamoClient = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

// Configuration
const KENDRA_INDEX_ID = 'a391fae9-9a18-45b7-9909-8d8f31dd4253';
const CLAUDE_MODEL_ID = 'anthropic.claude-3-haiku-20240307-v1:0';
const QUERY_HISTORY_TABLE = 'QueryHistory112020251851';
const SYSTEM_CONFIG_TABLE = 'SystemConfig112020251851';

// Sample questions
const SAMPLE_QUESTIONS = [
  "What are the key principles of SaaS architecture?",
  "How does multi-tenancy work in SaaS applications?", 
  "What are the best practices for SaaS data isolation?",
  "What are the different SaaS deployment models?",
  "How do you scale SaaS applications effectively?"
];

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Get sample questions
app.get('/api/sample-questions', (req, res) => {
  res.json({ questions: SAMPLE_QUESTIONS });
});

// Query processing endpoint
app.post('/api/query', async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query || query.trim().length === 0) {
      return res.status(400).json({ error: 'Query is required' });
    }

    console.log('Processing query:', query);

    // Step 1: Retrieve relevant documents from Kendra
    const retrieveCommand = new RetrieveCommand({
      IndexId: KENDRA_INDEX_ID,
      QueryText: query,
      PageSize: 10
    });

    let kendraResponse;
    try {
      kendraResponse = await kendraClient.send(retrieveCommand);
      console.log('Kendra response:', JSON.stringify(kendraResponse, null, 2));
    } catch (kendraError) {
      console.error('Kendra error:', kendraError);
      return res.status(500).json({ 
        error: 'Failed to retrieve documents from knowledge base',
        details: kendraError.message 
      });
    }

    // Step 2: Prepare context from retrieved documents
    let context = '';
    if (kendraResponse.ResultItems && kendraResponse.ResultItems.length > 0) {
      context = kendraResponse.ResultItems
        .map(item => item.Content)
        .join('\n\n');
    }

    if (!context) {
      return res.json({
        query,
        response: "I couldn't find relevant information in the knowledge base to answer your question. Please try rephrasing your question or asking about SaaS architecture topics.",
        sources: []
      });
    }

    // Step 3: Generate response using Bedrock Claude
    const prompt = `Human: Based on the following context from SaaS architecture documents, please provide a comprehensive and detailed answer to the user's question. Use only the information provided in the context.

Context:
${context}

Question: ${query}

Please provide a detailed, well-structured response based solely on the information in the context above. If the context doesn't contain enough information to fully answer the question, please indicate what information is available and suggest related topics that might be helpful.
Assistant: I'll help you with that.`;

    const requestBody = {
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 2000,
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    };

    const invokeCommand = new InvokeModelCommand({
      modelId: CLAUDE_MODEL_ID,
      body: JSON.stringify(requestBody),
      contentType: 'application/json',
      accept: 'application/json'
    });

    let bedrockResponse;
    try {
      bedrockResponse = await bedrockClient.send(invokeCommand);
      const responseBody = JSON.parse(new TextDecoder().decode(bedrockResponse.body));
      console.log('Bedrock response:', responseBody);
      
      const generatedResponse = responseBody.content[0].text;

      // Step 4: Log query to DynamoDB
      const queryId = uuidv4();
      const timestamp = new Date().toISOString();
      
      try {
        await docClient.send(new PutCommand({
          TableName: QUERY_HISTORY_TABLE,
          Item: {
            queryId,
            timestamp,
            query,
            response: generatedResponse,
            sources: kendraResponse.ResultItems?.map(item => ({
              title: item.DocumentTitle || 'Unknown',
              uri: item.DocumentURI || '',
              excerpt: item.Content?.substring(0, 200) + '...'
            })) || []
          }
        }));
      } catch (dynamoError) {
        console.error('Failed to log query:', dynamoError);
      }

      // Return response
      res.json({
        query,
        response: generatedResponse,
        sources: kendraResponse.ResultItems?.map(item => ({
          title: item.DocumentTitle || 'SaaS Architecture Document',
          uri: item.DocumentURI || '',
          excerpt: item.Content?.substring(0, 200) + '...'
        })) || []
      });

    } catch (bedrockError) {
      console.error('Bedrock error:', bedrockError);
      return res.status(500).json({ 
        error: 'Failed to generate response',
        details: bedrockError.message 
      });
    }

  } catch (error) {
    console.error('Query processing error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`RAG Backend server running on port ${port}`);
  console.log(`Health check: http://localhost:${port}/api/health`);
});
