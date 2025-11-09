export default function menu() {
  return [
    // {
    //   name: "internal",
    //   display_name: "Internal",
    //   icon: "ri-home-office-fill",
    //   route: null,
    //   caret: true,
    //   childs: [
    //     {
    //       name: "internal.internals",
    //       display_name: "Internals",
    //       icon: null,
    //       route: "internal.internals",
    //       caret: false,
    //     },
    //   ],
    // },

    {
      name: "articles",
      display_name: "Articles",
      icon: "ri-community-line",
      route: null,
      caret: true,
      childs: [
        {
          name: "articles.article",
          display_name: "Article",
          icon: null,
          route: "articles.article",
          caret: false,
        },
        // {
        //   name: "articles.category",
        //   display_name: "Category",
        //   icon: null,
        //   route: "articles.category",
        //   caret: false,
        // },
      ],
    },


  ];
}
