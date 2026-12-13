# amplify-asset-table-maker-v2

[![CI](https://github.com/atsupi/amplify-asset-table-maker-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/atsupi/amplify-asset-table-maker-v2/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![AWS Amplify](https://img.shields.io/badge/AWS-Amplify-FF9900?logo=awsamplify&logoColor=white)

備品・アセット情報の登録および一覧管理を行う、React + TypeScript + Vite と AWS Amplify ベースのフルスタック Web アプリケーションです。

## Tech Stack

- **Frontend:** React, TypeScript (Strict Mode), Vite
- **Backend / Cloud:** AWS Amplify, Amazon DynamoDB, AWS AppSync, Amazon Cognito
- **Testing & CI:** Vitest, GitHub Actions

## Getting Started

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev

# 型チェック & 単体テストの実行
npx tsc --noEmit && npx vitest run
```
