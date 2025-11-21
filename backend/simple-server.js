const express = require('express');
const cors = require('cors');
const { KendraClient, RetrieveCommand } = require('@aws-sdk/client-kendra');
const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const kendraClient = new KendraClient({ region: 'us-east-1' });
const bedrockClient = new BedrockRuntimeClient({ region: 'us-east-1' });

const KENDRA_INDEX_ID = 'a391fae9-9a18-45b7-9909-8d8f31dd4253';
const CLAUDE_MODEL_ID = 'anthropic.claude-3-haiku-20240307-v1:0';

const SAMPLE_QUESTIONS = [
  "What are the key principles of SaaS architecture?",
  "How does multi-tenancy work in SaaS applications?", 
  "What are the best practices for SaaS data isolation?",
  "What are the different SaaS deployment models?",
  "How do you scale SaaS applications effectively?"
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.get('/api/sample-questions', (req, res) => {
  res.json({ questions: SAMPLE_QUESTIONS });
});

app.post('/api/query', async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query || query.trim().length === 0) {
      return res.status(400).json({ error: 'Query is required' });
    }

    console.log('Processing query:', query);

    // Retrieve from Kendra
    const retrieveCommand = new RetrieveCommand({
      IndexId: KENDRA_INDEX_ID,
      QueryText: query,
      PageSize: 5
    });

    const kendraResponse = await kendraClient.send(retrieveCommand);
    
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

    // Generate response with Bedrock
    const prompt = `Human: Based on the following context from SaaS architecture documents, provide a comprehensive answer to the question.

Context:
${context}

Question: ${query}

Please provide a detailed response based on the context above.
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

    const bedrockResponse = await bedrockClient.send(invokeCommand);
    const responseBody = JSON.parse(new TextDecoder().decode(bedrockResponse.body));
    const generatedResponse = responseBody.content[0].text;

    res.json({
      query,
      response: generatedResponse,
      sources: kendraResponse.ResultItems?.map(item => ({
        title: item.DocumentTitle || 'SaaS Architecture Document',
        uri: item.DocumentURI || '',
        excerpt: item.Content?.substring(0, 200) + '...'
      })) || []
    });

  } catch (error) {
    console.error('Query processing error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
});

app.listen(port, () => {
  console.log(`RAG Backend server running on port ${port}`);
});
