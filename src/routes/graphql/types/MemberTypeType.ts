import { GraphQLObjectType, GraphQLFloat, GraphQLInt, GraphQLString } from 'graphql';
import { ProfileType } from './ProfileType.js';

export const MemberTypeType = new GraphQLObjectType({
  name: 'MemberType',
  fields: () => ({
    id: { type: GraphQLString },
    discount: { type: GraphQLFloat },
    postsLimitPerMonth: { type: GraphQLInt },
    profiles: {
      type: ProfileType,
      resolve: (parent, _, ctx) =>
        ctx.prisma.profile.findMany({ where: { memberTypeId: parent.id } }),
    },
  }),
});
