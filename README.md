# RAG Implementation Project

A comprehensive Retrieval-Augmented Generation (RAG) system built with AWS services, featuring document ingestion, intelligent search, and a modern React frontend.

## 🏗️ Architecture Overview

This project implements a production-ready RAG system using:

- **AWS Kendra** for intelligent document search and retrieval
- **AWS S3** for document storage
- **AWS Lambda** for serverless processing
- **React** frontend with TypeScript
- **Node.js** backend with Express
- **AWS CDK** for infrastructure as code

## 📁 Project Structure

```
rag-implementation-112020251851/
├── frontend/                 # React TypeScript frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/                  # Node.js Express backend
│   ├── server.js
│   ├── simple-server.js
│   └── package.json
├── cdk/                      # AWS CDK infrastructure
│   ├── lib/
│   ├── bin/
│   └── package.json
├── generated-diagrams/       # Architecture diagrams
├── specs/                    # Technical specifications
├── pricing/                  # Cost analysis
├── qr-code/                  # Project QR code
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate permissions
- AWS CDK CLI installed (`npm install -g aws-cdk`)

### 1. Deploy Infrastructure

```bash
cd cdk
npm install
cdk bootstrap  # First time only
cdk deploy
```

### 2. Start Backend

```bash
cd backend
npm install
npm start
```

### 3. Start Frontend

```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## 🏛️ Infrastructure Components

### AWS Services Used

- **Amazon Kendra**: Intelligent search service for document retrieval
- **Amazon S3**: Document storage and static website hosting
- **AWS Lambda**: Serverless functions for document processing
- **Amazon CloudFront**: Content delivery network
- **AWS IAM**: Identity and access management

### Key Features

- **Document Ingestion**: Upload and process various document formats
- **Intelligent Search**: Natural language queries with semantic understanding
- **Real-time Results**: Fast retrieval with relevance scoring
- **Scalable Architecture**: Serverless components that scale automatically
- **Security**: IAM roles and policies for secure access

## 📊 Architecture Diagrams

The project includes comprehensive architecture diagrams:

- **System Architecture**: Overall system design and component relationships
- **Document Ingestion Flow**: How documents are processed and indexed
- **Query Flow**: User query processing and result retrieval
- **AWS Infrastructure**: Detailed AWS service deployment

View diagrams in the `generated-diagrams/` folder.

## 💰 Cost Analysis

Detailed cost analysis available in `pricing/rag_solution_cost_analysis.md`:

- **Development Environment**: ~$50-100/month
- **Production Environment**: ~$200-500/month
- **Enterprise Scale**: $1000+/month

Costs vary based on:
- Document volume and size
- Query frequency
- Data transfer requirements
- Storage needs

## 🔧 Configuration

### Environment Variables

Backend configuration:
```bash
PORT=3001
AWS_REGION=us-east-1
KENDRA_INDEX_ID=your-kendra-index-id
S3_BUCKET_NAME=your-s3-bucket-name
```

Frontend configuration:
```bash
REACT_APP_API_URL=http://localhost:3001
```

### AWS Permissions

Required IAM permissions:
- Kendra query and retrieve operations
- S3 read/write access
- Lambda execution role
- CloudWatch logs access

## 📚 API Documentation

### Backend Endpoints

- `GET /api/health` - Health check
- `POST /api/search` - Search documents
- `POST /api/upload` - Upload documents
- `GET /api/documents` - List documents

### Frontend Components

- **SearchInterface**: Main search component
- **DocumentUpload**: File upload interface
- **ResultsDisplay**: Search results presentation
- **DocumentViewer**: Document preview

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Infrastructure Tests
```bash
cd cdk
npm test
```

## 📈 Monitoring and Logging

- **CloudWatch Logs**: Application and Lambda logs
- **CloudWatch Metrics**: Performance monitoring
- **X-Ray Tracing**: Request tracing (optional)
- **Health Checks**: Automated health monitoring

## 🔒 Security Considerations

- **IAM Roles**: Least privilege access
- **VPC Configuration**: Network isolation
- **Encryption**: Data encryption at rest and in transit
- **API Security**: Rate limiting and authentication
- **Input Validation**: Sanitized user inputs

## 🚀 Deployment Options

### Development
- Local development with AWS services
- Hot reloading for frontend and backend
- Local testing with mock data

### Staging
- Separate AWS environment
- Automated testing pipeline
- Performance testing

### Production
- Multi-AZ deployment
- Auto-scaling configuration
- Backup and disaster recovery
- Monitoring and alerting

## 📋 Jira Integration

Project includes Jira story templates in `jira-stories-summary.md`:
- Epic and story breakdown
- Acceptance criteria
- Estimation guidelines
- Sprint planning templates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the documentation in `specs/` folder
- Review architecture diagrams
- Consult the cost analysis
- Open an issue for bugs or feature requests

## 🔗 Related Resources

- [AWS Kendra Documentation](https://docs.aws.amazon.com/kendra/)
- [AWS CDK Guide](https://docs.aws.amazon.com/cdk/)
- [React Documentation](https://reactjs.org/docs/)
- [Node.js Best Practices](https://nodejs.org/en/docs/)

---

**Project Generated**: November 20, 2024
**Last Updated**: November 21, 2024
