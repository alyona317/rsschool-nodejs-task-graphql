import { GraphQLObjectType, GraphQLString, GraphQLBoolean, GraphQLInt } from 'graphql';
import { UserType } from './UserType.js';
import { MemberTypeType } from './MemberTypeType.js';
import { UUIDType } from './uuid.js';

export const ProfileType = new GraphQLObjectType({
  name: 'Profile',
  fields: () => ({
    id: { type: UUIDType },
    isMale: { type: GraphQLBoolean },
    yearOfBirth: { type: GraphQLInt },
    memberType: {
      type: MemberTypeType,
      resolve: (parent, _, ctx) =>
        ctx.prisma.memberType.findUnique({ where: { id: parent.memberTypeId } }),
    },
    user: {
      type: UserType,
      resolve: (parent, _, ctx) =>
        ctx.prisma.user.findUnique({ where: { id: parent.userId } }),
    },
  }),
});
