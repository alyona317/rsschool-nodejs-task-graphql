import { GraphQLObjectType, GraphQLString, GraphQLFloat } from 'graphql';
import { UserType } from './UserType.js';

export const ProfileType = new GraphQLObjectType({
  name: 'Profile',
  fields: () => ({
    id: { type: GraphQLString },
    isMale: { type: GraphQLString },
    yearOfBirth: { type: GraphQLFloat },
    memberType: { type: GraphQLString },
    user: {
      type: UserType,
      resolve: (parent, _, ctx) =>
        ctx.prisma.user.findUnique({ where: { id: parent.userId } }),
    },
  }),
});
