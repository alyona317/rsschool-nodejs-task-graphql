import {
  GraphQLObjectType,
  GraphQLString,
  GraphQLFloat,
  GraphQLList,
  GraphQLNonNull,
} from 'graphql';
import { UserType } from './UserType.js';
import { PostType } from './PostType.js';
import { ProfileType } from './ProfileType.js';
import { MemberTypeType } from './MemberTypeType.js';
import { MemberTypeIdEnum } from './MemberTypeEnum.js';
import { UUIDType } from './uuid.js';

export const RootQueryType = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    users: {
      type: new GraphQLList(UserType),
      resolve: (_, __, ctx) => ctx.prisma.user.findMany(),
    },
    user: {
      type: UserType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: async (_, { id }, ctx) => {
        const user = await ctx.prisma.user.findUnique({ where: { id } });
        return user || null;
      },
    },
    posts: {
      type: new GraphQLList(PostType),
      resolve: (_, __, ctx) => ctx.prisma.post.findMany(),
    },
    post: {
      type: PostType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: async (_, { id }, ctx) => {
        const post = await ctx.prisma.post.findUnique({ where: { id } });
        return post || null;
      },
    },
    profiles: {
      type: new GraphQLList(ProfileType),
      resolve: (_, __, ctx) => ctx.prisma.profile.findMany(),
    },
    profile: {
      type: ProfileType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: async (_, { id }, ctx) => {
        const profile = await ctx.prisma.profile.findUnique({ where: { id } });
        return profile || null;
      },
    },
    memberTypes: {
      type: new GraphQLList(MemberTypeType),
      resolve: (_, __, ctx) => ctx.prisma.memberType.findMany(),
    },
    memberType: {
      type: MemberTypeType,
      args: { id: { type: new GraphQLNonNull(MemberTypeIdEnum) } },
      resolve: async (_, { id }, ctx) => {
        const mt = await ctx.prisma.memberType.findUnique({ where: { id } });
        return mt || null;
      },
    },
  },
});
