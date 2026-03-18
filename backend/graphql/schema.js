const { buildSchema } = require('graphql');
const Post = require('../models/Post');

const schema = buildSchema(`
  type Post {
    id: ID!
    content: String!
    createdAt: String
  }
  type Feed {
    posts: [Post]
  }
  type Query {
    feed: Feed
  }
`);

module.exports = schema;