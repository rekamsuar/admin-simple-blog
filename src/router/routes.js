import { checkAuth } from "@/service/AuthService";

export default [
  // Auth Login
  {
    path: "/auth",
    children: [
      {
        path: "login",
        name: "auth.login",
        meta: {
          title: "Login",
        },
        component: () => import("@/views/Pages/Auth/Login.vue"),
      },
    ],
  },

  {
    path: "/dashboard",
    name: "dashboard",
    meta: {
      auth: true,
    },
    component: () => import("@/views/Pages/Dashboards/Index.vue"),
  },

  // modules
  // {
  //   path: "/internal",
  //   name: "internal",
  //   children: [
  //     {
  //       path: "internals",
  //       name: "internal.internals",
  //       meta: {
  //         title: "Internal",
  //         auth: true,
  //       },
  //       component: () => import("@/views/Pages/Internal/Index.vue"),
  //     },
  //     {
  //       path: ":id",
  //       name: "internal.detail",
  //       meta: {
  //         title: "Internal Detail",
  //         auth: true,
  //       },
  //       component: () => import("@/views/Pages/Internal/Detail.vue"),
  //     }
  //   ],
  // },
  {
    path: "/articles",
    name: "articles",
    children: [
      {
        path: "article",
        name: "articles.article",
        meta: {
          title: "Article",
          auth: true,
        },
        component: () => import("@/views/Pages/Articles/Article/Index.vue"),
      },
      {
        path: "addArticle",
        name: "article.addArticle",
        meta: {
          title: "Add Article",
          auth: true,
        },
        component: () => import("@/views/Pages/Articles/Article/AddArticle.vue"),
      }
    ],
  },

  {
    path: "/",
    redirect: () => {
      return checkAuth() ? "/dashboard" : "/auth/login";
    },
  },
];
