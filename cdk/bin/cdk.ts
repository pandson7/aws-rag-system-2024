#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { RagImplementationStack112020251851 } from '../lib/cdk-stack';

const app = new cdk.App();
new RagImplementationStack112020251851(app, 'RagImplementationStack112020251851', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
