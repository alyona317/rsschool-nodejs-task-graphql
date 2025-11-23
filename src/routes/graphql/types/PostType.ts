import { GraphQLObjectType, GraphQLString } from 'graphql';
import { UserType } from './UserType.js';
import { UUIDType } from './uuid.js';

export const PostType = new GraphQLObjectType({
  name: 'Post',
  fields: () => ({
    id: { type: UUIDType },
    title: { type: GraphQLString },
    content: { type: GraphQLString },
    author: {
      type: UserType,
      resolve: (parent, _, ctx) =>
        ctx.prisma.user.findUnique({ where: { id: parent.authorId } }),
    },
  }),
});
