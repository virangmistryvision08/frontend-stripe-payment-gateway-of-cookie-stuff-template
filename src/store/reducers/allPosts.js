import { createSlice } from "@reduxjs/toolkit";

const allPostsSlice = createSlice({
  name: "allCourses",
  initialState: {
    allPosts: [
      {
        postImg:
          "../../../images/posts/a962caa22b7d2fdef73da58f3c1c73d07caf4ee9.png",
        postName: "Chef Cooking Life",
        date:"March 11, 2022  No Comments",
        description:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident",
        id: 201,
      },
      {
        postImg:
          "../../../images/posts/c99e3dac48598745df1946b94686619877d4c510.png",
        postName: "Cool way to cook food",
        date:"March 11, 2022  No Comments",
        description:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident",
        id: 202,
      },
      {
        postImg:
          "../../../images/posts/c5b61459e390735629a91608b9df029ef3062b29.png",
        postName: "Make Spicy Food",
        date:"March 11, 2022  No Comments",
        description:"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident",
        id: 203,
      },
    ],
  },
  reducers: {

  },
});

export default allPostsSlice.reducer;
