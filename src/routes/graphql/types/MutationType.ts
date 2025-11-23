import {
  GraphQLObjectType,
  GraphQLString,
  GraphQLFloat,
  GraphQLList,
} from 'graphql';

export const MutationType = new GraphQLObjectType({
  name: 'Mutations',
  fields: {
    createUser: {
      type: UserType,
      args: {
        name: { type: GraphQLString },
        balance: { type: GraphQLFloat },
      },
      resolve: (_, args, ctx) => ctx.prisma.user.create({ data: args }),
    },
    deleteUser: {
      type: GraphQLString,
      args: { id: { type: GraphQLString } },
      resolve: async (_, { id }, ctx) => {
        await ctx.prisma.user.delete({ where: { id } });
        return 'deleted';
      },
    },
  },
});
