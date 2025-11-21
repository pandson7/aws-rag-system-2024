# Technical Design Document

## Introduction

This document outlines the technical architecture for a RAG (Retrieval Augmented Generation) system using Amazon Kendra for document indexing and retrieval, combined with Amazon Bedrock Claude 4 for response generation. The system provides a React-based web interface for natural language querying.

## System Architecture

### High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Web     │    │   Node.js API   │    │  Amazon Kendra  │
│   Frontend      │◄──►│   Backend       │◄──►│   Index         │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │ Amazon Bedrock  │
                       │   Claude 4      │
                       └─────────────────┘
```

### Component Architecture

#### Frontend Layer (React)
- **Technology**: React.js with local development server
- **Responsibilities**:
  - User interface for query input
  - Display of sample questions
  - Response rendering
  - Loading states and error handling
- **Key Components**:
  - QueryInterface: Main query input and submission
  - SampleQuestions: Predefined question selection
  - ResponseDisplay: Formatted response presentation
  - ErrorBoundary: Error handling and user feedback

#### Backend API Layer (Node.js)
- **Technology**: Node.js with Express framework
- **Responsibilities**:
  - API endpoints for query processing
  - Integration with Amazon Kendra
  - Integration with Amazon Bedrock
  - Document ingestion coordination
- **Key Endpoints**:
  - `POST /api/query`: Process natural language queries
  - `GET /api/sample-questions`: Retrieve sample questions
  - `POST /api/ingest`: Trigger document ingestion
  - `GET /api/health`: System health check

#### Document Processing Layer
- **Technology**: Amazon Kendra
- **Responsibilities**:
  - PDF document ingestion from ~/ea_sample_docs/rag_docs
  - Full-text indexing and search
  - Semantic search capabilities
  - Context retrieval for queries

#### Response Generation Layer
- **Technology**: Amazon Bedrock Claude 4
- **Responsibilities**:
  - Natural language understanding
  - Context synthesis from retrieved documents
  - Comprehensive response generation
  - Accuracy validation against source content

## Data Flow

### Query Processing Sequence

```
User Query → React Frontend → Node.js API → Amazon Kendra → Amazon Bedrock → Response
     ▲                                                                            │
     └────────────────────────────────────────────────────────────────────────────┘
```

1. **User Input**: User submits natural language query through React interface
2. **API Processing**: Node.js backend receives query and validates input
3. **Document Retrieval**: Amazon Kendra searches indexed documents for relevant content
4. **Context Preparation**: Retrieved document sections are formatted for LLM consumption
5. **Response Generation**: Amazon Bedrock Claude 4 generates comprehensive response
6. **Response Delivery**: Formatted response returned to frontend for display

### Document Ingestion Flow

```
PDF Documents → Kendra Data Source → Kendra Index → Ready for Queries
```

1. **Document Discovery**: System scans ~/ea_sample_docs/rag_docs for PDF files
2. **Content Extraction**: Kendra extracts text content from PDF documents
3. **Indexing**: Full-text and semantic indexing of document content
4. **Validation**: Confirm successful ingestion and index readiness

## Technical Implementation Details

### Amazon Kendra Configuration
- **Index Type**: Enterprise edition for advanced semantic search
- **Data Source**: S3 bucket containing uploaded PDF documents
- **Document Formats**: PDF support with text extraction
- **Search Features**: Natural language queries, semantic search, passage ranking

### Amazon Bedrock Integration
- **Model**: Claude 4 (claude-3-sonnet-20240229)
- **Prompt Engineering**: Structured prompts for accurate, comprehensive responses
- **Context Management**: Efficient handling of retrieved document passages
- **Response Formatting**: Structured output for frontend consumption

### Database Requirements
- **Primary Storage**: Amazon DynamoDB for application metadata
- **Tables**:
  - QueryHistory: Store query logs and responses
  - DocumentMetadata: Track ingested documents and status
  - SystemConfig: Application configuration settings

### Infrastructure as Code (CDK)
- **Framework**: AWS CDK with TypeScript
- **Resources**:
  - Amazon Kendra index and data source
  - Amazon Bedrock model access
  - DynamoDB tables
  - IAM roles and policies
  - Lambda functions for document processing

### Security Considerations
- **IAM Roles**: Least privilege access for all AWS services
- **API Security**: Input validation and sanitization
- **Data Privacy**: No persistent storage of user queries beyond logging
- **Error Handling**: Secure error messages without sensitive information exposure

## Sample Questions Strategy

Based on the SaaS Architecture Fundamentals document, sample questions will include:

1. **Broad Conceptual**: "What are the key principles of SaaS architecture?"
2. **Technical Specific**: "How does multi-tenancy work in SaaS applications?"
3. **Implementation Details**: "What are the best practices for SaaS data isolation?"
4. **Architectural Patterns**: "What are the different SaaS deployment models?"
5. **Performance Considerations**: "How do you scale SaaS applications effectively?"

## Performance Requirements

### Response Time Targets
- **Query Processing**: < 10 seconds for standard queries
- **Document Retrieval**: < 3 seconds from Kendra
- **Response Generation**: < 7 seconds from Bedrock
- **Frontend Loading**: < 3 seconds initial load

### Scalability Considerations
- **Concurrent Users**: Support for multiple simultaneous queries
- **Document Volume**: Efficient handling of document corpus growth
- **Query Complexity**: Optimized processing for various query types

## Error Handling Strategy

### Frontend Error Handling
- User-friendly error messages
- Graceful degradation for service unavailability
- Retry mechanisms for transient failures
- Loading states and progress indicators

### Backend Error Handling
- Comprehensive logging for debugging
- Circuit breaker patterns for external service calls
- Fallback responses for service failures
- Input validation and sanitization

## Deployment Architecture

### Local Development
- React development server on localhost:3000
- Node.js API server on localhost:3001
- AWS services accessed via SDK with local credentials

### AWS Resource Deployment
- CDK deployment for all AWS infrastructure
- Automated resource provisioning
- Environment-specific configurations
- Resource cleanup and management

## Monitoring and Observability

### Logging Strategy
- Application logs for query processing
- AWS service logs (Kendra, Bedrock)
- Error tracking and alerting
- Performance metrics collection

### Health Monitoring
- API endpoint health checks
- AWS service availability monitoring
- Response time tracking
- Error rate monitoring
