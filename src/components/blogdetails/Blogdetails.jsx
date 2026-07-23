import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
const BASE_URL = import.meta.env.VITE_BASE_URL;
import "./blogdetails.css"

export const Blogdetails = () => {
    const [state, setState] = useState(null)
    const { id } = useParams()

    const getBlogById = async () => {
        try {
            const blogRes = await axios.get(`${BASE_URL}/api/blog-details/${id}`)
            console.log(blogRes);
            setState(blogRes.data.record)


        } catch (err) {
            console.log(err);

        }
    }

    useEffect(() => {
        window.scroll(1, 1)
        getBlogById()
    }, [])
    return (
        <div className="container-fluid" style={{ marginTop: "2%" }}>
            <div className="row">
                <div className="col-md-6">
                    <div>
                        <img src={`${BASE_URL}/uploads/${state?.images}`} alt="" className='my_blog_img' />
                    </div>
                    <br />
                    <p style={{ textAlign: "justify", lineHeight: "40px", fontSize: "25px" }}>
                        {state?.blogdescription}
                    </p>
                    <br />
                    <p style={{ fontSize: "25px" }}>
                        <b>Author : {state?.blogauthor} <span style={{ float: "right" }}> <b>Published Date</b> {state?.createdAt}</span></b>
                    </p>
                    <div className="container my-5">
                        <div className="row justify-content-center">
                            <div className="col-lg-12">
                                <div className="card shadow border-0">
                                    <div className="card-body p-4">
                                        <h3 className="mb-4 text-center">Leave a Comment</h3>
                                        <form>
                                            {/* Name */}
                                            <div className="mb-3">
                                                <label className="form-label">Your Name</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Enter your name"
                                                    required=""
                                                />
                                            </div>
                                            {/* Email */}
                                            <div className="mb-3">
                                                <label className="form-label">Email Address</label>
                                                <input
                                                    type="email"
                                                    className="form-control"
                                                    placeholder="Enter your email"
                                                    required=""
                                                />
                                            </div>
                                            {/* Comment */}
                                            <div className="mb-3">
                                                <label className="form-label">Comment</label>
                                                <textarea
                                                    className="form-control"
                                                    rows={5}
                                                    style={{ height: "120px" }}
                                                    placeholder="Write your comment..."
                                                    required=""
                                                    defaultValue={""}
                                                />
                                            </div>
                                            {/* Buttons */}
                                            <div className="d-flex justify-content-end gap-2">

                                                <button type="submit" className="btn btn-primary px-4">
                                                    Post Comment
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>


                <div className="col-md-6"></div>
            </div>
        </div>
    )
}
