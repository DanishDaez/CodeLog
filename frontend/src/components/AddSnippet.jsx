import axios from "axios";
import React, { useState } from "react";

const AddSnippet = () => {
  const [formData, setFormData] = useState({
    title: "",
    snippet: "",
    category: "javascript",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const validationErrors = {};
      if (!formData.title) {
        validationErrors.title = "Title is Required";
      } else if (formData.title.length > 20) {
        validationErrors.title = "Dont make the title so long";
      }

      if (!formData.snippet) {
        validationErrors.snippet = "Snippet is required";
      }
      if (!formData.category) {
        validationErrors.category =
          "Category is required or select a correct one";
      }

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
      } else {
        console.log("success:");
        const token =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTRjNWUxODQ4YjNjNWIwZTM4ZDU3MzgiLCJlbWFpbCI6ImdAZ21haWwuY29tIiwiaWF0IjoxNzY3MjcxOTU0LCJleHAiOjE3NjcyNzU1NTR9.suPBMVxiOQYhHWMyeX-F8XHclCmodj4YkxNsZowKLc8";

        await axios.post(
          "http://localhost:3000/snippet",
          {
            title: formData.title,
            snippet: formData.snippet,
            category: formData.category,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  console.log(Object.keys(errors), formData);
  return (
    <div className="m-4 px-20 p-4  border-1 w-fit mx-auto flex justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        <input
          onChange={handleChange}
          value={formData.title}
          className="border-1 rounded-md border-red-800 w-60 p-1 pr-4"
          placeholder="Add title"
          type="text"
          name="title"
          id="title"
        />
        {errors.title && (
          <p className="text-red-700 text-md m-0">{errors.title}</p>
        )}

        <input
          onChange={handleChange}
          value={formData.snippet}
          className="border-1 rounded-md border-red-800 m-0 w-60 p-1 pr-4"
          placeholder="Add Snippet"
          type="text"
          name="snippet"
          id="snippet"
        />
        {errors.snippet && (
          <p className="text-red-700 text-md ">{errors.snippet}</p>
        )}

        <label className="">
          Category:{" "}
          <select
            value={formData.category}
            className="hover:cursor-pointer hover:bg-gray-200 px-2 rounded-md"
            name="category"
            onChange={handleChange}
          >
            <option value="javascript">Javascript</option>
            <option value="terminal">Terminal</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
          </select>
        </label>
        <button
          onClick={handleSubmit}
          type="submit"
          className="hover:cursor-pointer bg-red-800 p-2 text-white font-semibold rounded-md border-1 border-gray-300"
        >
          Add Snippet
        </button>
      </form>
    </div>
  );
};

export default AddSnippet;
