# GitHub Contributor Automation

## Description
This project automates the process of discovering, evaluating, and contributing to beginner-friendly open-source issues on GitHub. It is tailored to match the skillset of an AWS Serverless Engineer with expertise in Node.js, TypeScript, AWS CDK, Kafka, and event-driven architectures.

## Features
- Discover issues with labels such as `good first issue`, `help wanted`, `documentation`, `bug`.
- Evaluate repositories for maintenance activity and unassigned issues.
- Clone repositories and reproduce issues automatically.
- Implement fixes following the repository's coding standards.
- Commit and create detailed Pull Requests with explanations.

## Requirements
- Node.js (v16+)
- Git
- Python (for build scripts in some repositories)
- Cursor IDE (optional, for managing and debugging)

## Installation
1. Clone this repository.
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies.
   ```bash
   npm install
   ```

3. Add your GitHub Personal Access Token (PAT).
   - Create a `.env` file in the project root and add the following line:
     ```env
     GITHUB_TOKEN=<your-github-token>
     ```

## Usage
1. To discover and evaluate issues:
   ```bash
   node discoverIssues.js
   ```
2. To reproduce and fix issues:
   ```bash
   node fixIssue.js <issue-url>
   ```
3. To create and submit a Pull Request:
   ```bash
   node createPR.js
   ```