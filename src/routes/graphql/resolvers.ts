export const resolvers = {
  RootQueryType: {
    // memberTypes: [MemberType!]!
    // memberType(id: MemberTypeId!): MemberType
    // users: [User!]!
    // user(id: UUID!): User
    // posts: [Post!]!
    // post(id: UUID!): Post
    // profiles: [Profile!]!
    // profile(id: UUID!): Profile

    async user(_, args, ctx) {
      return ctx.prisma.user.findUnique({
        where: { id: args.id },
      });
    },
    User: {
      async posts(parent, _, ctx) {
        return ctx.prisma.post.findMany({
          where: { id: parent.id },
        });
      },
      async profile(parent, _, ctx) {
        return ctx.prisma.profile.findUnique({
          where: { userId: parent.id },
        });
      },
    },
    async memberType(_, args, ctx) {
      return ctx.prisma.memberType.findUnique({
        where: { id: args.id },
      });
    },
  },
};