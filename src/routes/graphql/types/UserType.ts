import { GraphQLObjectType, GraphQLString, GraphQLFloat, GraphQLList } from 'graphql';
import { ProfileType } from './ProfileType.js';
import { PostType } from './PostType.js';

export const UserType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    id: { type: GraphQLString },
    name: { type: GraphQLString },
    balance: { type: GraphQLFloat },
    profile: {
      type: ProfileType,
      resolve: (parent, _, ctx) => {
        return ctx.prisma.profile.findUnique({ where: { userId: parent.id } });
      },
    },
    posts: {
      type: new GraphQLList(PostType),
      resolve: (parent, _, ctx) => {
        return ctx.prisma.post.findMany({ where: { authorId: parent.id } });
      },
    },
  }),
});
