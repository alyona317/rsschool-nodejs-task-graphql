import {
  GraphQLSchema,
} from 'graphql';
import { RootQueryType } from './types/RootQueryType.js';
import { MutationType } from './types/MutationType.js';

export const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: MutationType,
});