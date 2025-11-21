import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as kendra from 'aws-cdk-lib/aws-kendra';

export class RagImplementationStack112020251851 extends cdk.Stack {
  public readonly documentBucket: s3.Bucket;
  public readonly kendraIndex: kendra.CfnIndex;
  public readonly queryHistoryTable: dynamodb.Table;
  public readonly documentMetadataTable: dynamodb.Table;
  public readonly systemConfigTable: dynamodb.Table;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // S3 Bucket for document storage
    this.documentBucket = new s3.Bucket(this, 'DocumentBucket112020251851', {
      bucketName: `rag-documents-112020251851`,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      cors: [{
        allowedMethods: [s3.HttpMethods.GET, s3.HttpMethods.PUT, s3.HttpMethods.POST],
        allowedOrigins: ['*'],
        allowedHeaders: ['*'],
      }]
    });

    // DynamoDB Tables
    this.queryHistoryTable = new dynamodb.Table(this, 'QueryHistoryTable112020251851', {
      tableName: 'QueryHistory112020251851',
      partitionKey: { name: 'queryId', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'timestamp', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    this.documentMetadataTable = new dynamodb.Table(this, 'DocumentMetadataTable112020251851', {
      tableName: 'DocumentMetadata112020251851',
      partitionKey: { name: 'documentId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    this.systemConfigTable = new dynamodb.Table(this, 'SystemConfigTable112020251851', {
      tableName: 'SystemConfig112020251851',
      partitionKey: { name: 'configKey', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Enable auto scaling for DynamoDB tables
    this.queryHistoryTable.autoScaleReadCapacity({ minCapacity: 5, maxCapacity: 100 });
    this.queryHistoryTable.autoScaleWriteCapacity({ minCapacity: 5, maxCapacity: 100 });
    this.documentMetadataTable.autoScaleReadCapacity({ minCapacity: 5, maxCapacity: 100 });
    this.documentMetadataTable.autoScaleWriteCapacity({ minCapacity: 5, maxCapacity: 100 });
    this.systemConfigTable.autoScaleReadCapacity({ minCapacity: 5, maxCapacity: 100 });
    this.systemConfigTable.autoScaleWriteCapacity({ minCapacity: 5, maxCapacity: 100 });

    // IAM Role for Kendra
    const kendraRole = new iam.Role(this, 'KendraRole112020251851', {
      assumedBy: new iam.ServicePrincipal('kendra.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('CloudWatchLogsFullAccess')
      ]
    });

    // Grant Kendra access to S3 bucket
    this.documentBucket.grantRead(kendraRole);

    // Kendra Index
    this.kendraIndex = new kendra.CfnIndex(this, 'KendraIndex112020251851', {
      name: 'RAGIndex112020251851',
      edition: 'ENTERPRISE_EDITION',
      roleArn: kendraRole.roleArn,
      description: 'Kendra index for RAG implementation'
    });

    // Kendra Data Source
    const dataSourceRole = new iam.Role(this, 'KendraDataSourceRole112020251851', {
      assumedBy: new iam.ServicePrincipal('kendra.amazonaws.com'),
    });

    this.documentBucket.grantRead(dataSourceRole);

    const dataSource = new kendra.CfnDataSource(this, 'KendraDataSource112020251851', {
      indexId: this.kendraIndex.attrId,
      name: 'S3DataSource112020251851',
      type: 'S3',
      roleArn: dataSourceRole.roleArn,
      dataSourceConfiguration: {
        s3Configuration: {
          bucketName: this.documentBucket.bucketName,
          documentsMetadataConfiguration: {
            s3Prefix: 'metadata/'
          }
        }
      }
    });

    // Output important values
    new cdk.CfnOutput(this, 'DocumentBucketName', {
      value: this.documentBucket.bucketName,
      description: 'S3 bucket for documents'
    });

    new cdk.CfnOutput(this, 'KendraIndexId', {
      value: this.kendraIndex.attrId,
      description: 'Kendra Index ID'
    });
  }
}
