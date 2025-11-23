import {
  GraphQLSchema,
} from 'graphql';
import { RootQueryType } from './types/RootQueryType.ts';
import { MutationType } from './types/MutationType.ts';

export const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: MutationType,
});