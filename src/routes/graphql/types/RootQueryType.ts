import { GraphQLObjectType, GraphQLString, GraphQLFloat, GraphQLList } from 'graphql';
import { UserType } from './UserType.js';
import { PostType } from './PostType.js'; 

export const RootQueryType = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    users: {
      type: new GraphQLList(UserType),
      resolve: (_, __, ctx) => ctx.prisma.user.findMany(),
    },
    user: {
      type: UserType,
      args: { id: { type: GraphQLString } },
      resolve: (_, args, ctx) => ctx.prisma.user.findUnique({ where: { id: args.id } }),
    },
    posts: {
      type: new GraphQLList(PostType),
      resolve: (_, __, ctx) => ctx.prisma.post.findMany(),
    },
    post: {
      type: PostType,
      args: { id: { type: GraphQLString } },
      resolve: (_, args, ctx) => ctx.prisma.post.findUnique({ where: { id: args.id } }),
    },
  },
});
