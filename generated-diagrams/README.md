# RAG System Architecture Diagrams

This directory contains AWS architecture diagrams generated based on the technical design specifications in `specs/design.md`.

## Generated Diagrams

### 1. RAG System Architecture (`rag-system-architecture.png`)
**Purpose**: High-level system architecture overview
**Components**:
- User interface layer
- React Web Application (Frontend)
- Node.js API Backend
- AWS Services (Kendra, Bedrock, DynamoDB)
- Document storage and processing flow

**Key Features**:
- Shows data flow from user to AWS services
- Illustrates document ingestion path (S3 → Kendra)
- Demonstrates query processing path (Kendra → Bedrock)

### 2. RAG Query Processing Flow (`rag-query-flow.png`)
**Purpose**: Detailed query processing sequence
**Flow Steps**:
1. User submits query through React interface
2. API call to Node.js backend
3. Query processing and validation
4. Document search via Amazon Kendra
5. Context retrieval and formatting
6. Response generation via Amazon Bedrock Claude 4
7. Query logging to DynamoDB
8. Response delivery to frontend
9. Result display to user

### 3. Document Ingestion Flow (`document-ingestion-flow.png`)
**Purpose**: Document upload and indexing process
**Flow Steps**:
1. PDF documents from local directory (`~/ea_sample_docs/rag_docs`)
2. Upload via API endpoint
3. File processing and validation
4. Storage in S3 bucket
5. Kendra data source synchronization
6. Content indexing for search
7. Metadata storage in DynamoDB

### 4. AWS Infrastructure Deployment (`aws-infrastructure-deployment.png`)
**Purpose**: CDK-based infrastructure deployment
**Components**:
- Local development environment with CDK
- AWS security layer (IAM roles, KMS encryption)
- API layer (API Gateway, Lambda functions)
- AI/ML services (Kendra, Bedrock)
- Storage layer (S3, DynamoDB)
- Monitoring (CloudWatch, X-Ray)

## Technical Implementation Details

### Architecture Patterns
- **Microservices**: Separate frontend and backend services
- **Serverless**: Lambda functions for API processing
- **Event-driven**: Asynchronous document processing
- **RAG Pattern**: Retrieval Augmented Generation workflow

### AWS Services Used
- **Amazon Kendra**: Document indexing and semantic search
- **Amazon Bedrock**: LLM for response generation (Claude 4)
- **DynamoDB**: Metadata and query history storage
- **S3**: Document storage and data source for Kendra
- **Lambda**: Serverless API processing
- **API Gateway**: RESTful API endpoints
- **IAM**: Security and access management
- **CloudWatch**: Logging and monitoring
- **X-Ray**: Distributed tracing

### Security Considerations
- IAM roles with least privilege access
- KMS encryption for data at rest
- Secure API endpoints with validation
- No persistent storage of sensitive user data

### Performance Targets
- Query processing: < 10 seconds
- Document retrieval: < 3 seconds
- Response generation: < 7 seconds
- Frontend loading: < 3 seconds

## File Locations
All diagrams are stored in PNG format in this directory:
- `/home/pandson/echo-architect-artifacts/rag-implementation-112020251851/generated-diagrams/`

## Usage
These diagrams can be used for:
- System documentation
- Architecture reviews
- Implementation planning
- Stakeholder presentations
- Technical discussions
