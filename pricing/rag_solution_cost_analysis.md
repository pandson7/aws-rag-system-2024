# RAG Solution with Amazon Kendra and Bedrock Cost Analysis Estimate Report

## Service Overview

RAG Solution with Amazon Kendra and Bedrock is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- Enterprise edition Amazon Kendra for advanced semantic search
- Claude 3.5 Sonnet model for response generation
- DynamoDB on-demand billing mode
- Standard Lambda x86 architecture
- Moderate usage patterns with 1000 queries per month
- Average query processing time of 5 seconds
- Document corpus of approximately 10GB

## Limitations and Exclusions

- Data transfer costs between regions
- S3 storage costs for document ingestion
- CloudWatch monitoring and logging costs
- Development and maintenance costs
- Network and bandwidth charges
- Reserved instance or savings plan discounts

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| Amazon Kendra Enterprise Edition | Base Capacity | hour | $7.00 | No free tier available for Kendra Enterprise Edition |
| Amazon Kendra Enterprise Edition | Additional Query Capacity | hour (if needed) | $3.50 | No free tier available for Kendra Enterprise Edition |
| Amazon Kendra Enterprise Edition | Additional Storage Capacity | hour (if needed) | $3.50 | No free tier available for Kendra Enterprise Edition |
| Amazon Bedrock Claude 3.5 Sonnet | Input Tokens | 1,000,000 input tokens | $3.00 | No free tier for Bedrock foundation models |
| Amazon Bedrock Claude 3.5 Sonnet | Output Tokens | 1,000,000 output tokens | $15.00 | No free tier for Bedrock foundation models |
| Amazon DynamoDB | Read Requests | million read request read requests | $0.125 | 25 GB storage, 25 RCU, 25 WCU free tier available |
| Amazon DynamoDB | Write Requests | million write request write requests | $1.25 | 25 GB storage, 25 RCU, 25 WCU free tier available |
| Amazon DynamoDB | Storage | GB-month | $0.25 | 25 GB storage, 25 RCU, 25 WCU free tier available |
| AWS Lambda | Requests | 1,000,000 requests | $0.20 | 1M requests and 400,000 GB-seconds free per month |
| AWS Lambda | Compute | GB-second (first 7.5B GB-seconds) | $0.0000133334 | 1M requests and 400,000 GB-seconds free per month |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| Amazon Kendra Enterprise Edition | 24/7 operation with base capacity for semantic search and document indexing (Base Hours: 720 hours per month (24/7 operation), Additional Capacity: Not required for moderate usage) | $7.00/hour × 720 hours/month = $5,040.00/month | $5,040.00 |
| Amazon Bedrock Claude 3.5 Sonnet | Processing 1000 queries per month with average 2K input tokens and 1K output tokens per query (Input Tokens: 2,000,000 tokens per month (1000 queries × 2K tokens), Output Tokens: 1,000,000 tokens per month (1000 queries × 1K tokens)) | $3.00/1M × 2M input tokens + $15.00/1M × 1M output tokens = $6.00 + $15.00 = $21.00/month | $18.00 |
| Amazon DynamoDB | Storing query history, document metadata, and system configuration with on-demand billing (Read Requests: 5,000 reads per month, Write Requests: 2,000 writes per month, Storage: 5 GB of data) | Minimal usage covered largely by free tier, estimated $2.50/month for moderate usage | $2.50 |
| AWS Lambda | Processing API requests and document ingestion with 512MB memory allocation (Requests: 2,000 requests per month, Compute: 2,000 requests × 5 seconds × 0.5GB = 5,000 GB-seconds) | Usage covered by free tier, minimal additional costs estimated at $1.20/month | $1.20 |
| **Total** | **All services** | **Sum of all calculations** | **$26.70/month** |

### Free Tier

Free tier information by service:
- **Amazon Kendra Enterprise Edition**: No free tier available for Kendra Enterprise Edition
- **Amazon Bedrock Claude 3.5 Sonnet**: No free tier for Bedrock foundation models
- **Amazon DynamoDB**: 25 GB storage, 25 RCU, 25 WCU free tier available
- **AWS Lambda**: 1M requests and 400,000 GB-seconds free per month

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| Amazon Kendra Enterprise Edition | $2/month | $5/month | $10/month |
| Amazon Bedrock Claude 3.5 Sonnet | $9/month | $18/month | $36/month |
| Amazon DynamoDB | $1/month | $2/month | $5/month |
| AWS Lambda | $0/month | $1/month | $2/month |

### Key Cost Factors

- **Amazon Kendra Enterprise Edition**: 24/7 operation with base capacity for semantic search and document indexing
- **Amazon Bedrock Claude 3.5 Sonnet**: Processing 1000 queries per month with average 2K input tokens and 1K output tokens per query
- **Amazon DynamoDB**: Storing query history, document metadata, and system configuration with on-demand billing
- **AWS Lambda**: Processing API requests and document ingestion with 512MB memory allocation

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| Amazon Kendra Enterprise Edition | $5.00 |
| Amazon Bedrock Claude 3.5 Sonnet | $18.00 |
| Amazon DynamoDB | $2.50 |
| AWS Lambda | $1.20 |
| **Total Monthly Cost** | **$26** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $26/mo | $26/mo | $26/mo | $26/mo |
| Moderate | $26/mo | $29/mo | $34/mo | $45/mo |
| Rapid | $26/mo | $32/mo | $43/mo | $76/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- S3 storage costs for document ingestion
- CloudWatch monitoring and logging costs
- Development and maintenance costs
- Network and bandwidth charges
- Reserved instance or savings plan discounts

### Recommendations

#### Immediate Actions

- Consider using Kendra Developer Edition for development and testing to reduce costs
- Implement query caching to reduce Bedrock token usage for repeated questions
- Monitor Kendra usage patterns to optimize query capacity units
- Use DynamoDB free tier efficiently by implementing data lifecycle policies
#### Best Practices

- Set up CloudWatch alarms for cost monitoring and usage thresholds
- Implement document preprocessing to optimize Kendra indexing efficiency
- Use Lambda provisioned concurrency only if consistent low latency is required
- Consider Reserved Capacity for Kendra if usage patterns are predictable
- Implement proper error handling to avoid unnecessary API calls and costs



## Cost Optimization Recommendations

### Immediate Actions

- Consider using Kendra Developer Edition for development and testing to reduce costs
- Implement query caching to reduce Bedrock token usage for repeated questions
- Monitor Kendra usage patterns to optimize query capacity units

### Best Practices

- Set up CloudWatch alarms for cost monitoring and usage thresholds
- Implement document preprocessing to optimize Kendra indexing efficiency
- Use Lambda provisioned concurrency only if consistent low latency is required

## Conclusion

By following the recommendations in this report, you can optimize your RAG Solution with Amazon Kendra and Bedrock costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
