import React, { useState, useEffect } from "react";
// import axios from "axios";

export default ({ comments }) => {
  // const [comments, setComments] = useState({});

  // const fetchComments = async () => {
  //   const res = await axios.get(
  //     `http://localhost:4001/posts/${postId}/comments`
  //   );
  //   setComments(res.data);
  // };

  // useEffect(() => {
  //   fetchComments();
  // }, []);

  const renderedComments = Object.values(comments).map((comment) => {
    let content;

    if (comment.status === "rejected") {
      content = "This comment has been rejected";
    } else if (comment.status === "approved") {
      content = comment.content;
    } else if (comment.status === "pending") {
      content = "This comment is awaiting moderation";
    }

    return <li key={comment.id}>{content}</li>;
  });

  return <ul>{renderedComments}</ul>;
};
