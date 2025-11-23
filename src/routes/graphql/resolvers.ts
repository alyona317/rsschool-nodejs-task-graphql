export const resolvers = {
  MemberType: {
    async memberType(parent, _, ctx) {
      return ctx.prisma.memberType.findUnique({
        where: { id: parent.memberTypeId },
      });
    },
  },
  Profile: {
    async memberType(parent, _, ctx) {
      return ctx.prisma.memberType.findUnique({
        where: { id: parent.memberTypeId },
      });
    },
  },
  User: {
    async profile(parent, _, ctx) {
      return ctx.prisma.profile.findUnique({
        where: { userId: parent.id },
      });
    },

    async posts(parent, _, ctx) {
      return ctx.prisma.post.findMany({
        where: { authorId: parent.id },
      });
    },

    async userSubscribedTo(parent, _, ctx) {
      const subs = await ctx.prisma.subscribersOnAuthors.findMany({
        where: { subscriberId: parent.id },
      });

      const authorIds = subs.map((s) => s.authorId);

      return ctx.prisma.user.findMany({
        where: { id: { in: authorIds } },
      });
    },

    async subscribedToUser(parent, _, ctx) {
      const subs = await ctx.prisma.subscribersOnAuthors.findMany({
        where: { authorId: parent.id },
      });

      const subscriberIds = subs.map((s) => s.subscriberId);

      return ctx.prisma.user.findMany({
        where: { id: { in: subscriberIds } },
      });
    },
  },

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
      async post(_, args, ctx) {
        return ctx.prisma.post.findUnique({
          where: { id: args.id },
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
  Mutations: {
    async createPost(_, args, ctx) {
      return ctx.prisma.post.create({
        data: args.dto,
      });
    },

    async changePost(_, args, ctx) {
      return ctx.prisma.post.update({
        where: { id: args.id },
        data: args.dto,
      });
    },

    async deletePost(_, args, ctx) {
      await ctx.prisma.post.delete({
        where: { id: args.id },
      });
      return 'ok';
    },
  },
};