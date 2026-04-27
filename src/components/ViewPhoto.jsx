import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import axios from 'axios'

const ViewPhoto = () => {
    const [photogallerydata, changephotoGalleryData] = new useState([])


    const fetchDataFromAPI=()=>{

        axios.get("//jsonplaceholder.typicode.com/photos").then(
            (response)=>{
                changephotoGalleryData(response.data)
            }
        ).catch()
    }
           
           
    useEffect( ()=>{fetchDataFromAPI()},[])      
               

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12">
                        {
                            photogallerydata.map(
                                (value, index) => {
                                    return (
                                        <div class="card">
                                            <img src={value.url} class="card-img-top" alt="..." />
                                            <div class="card-body">
                                                <p class="card-text">{value.id}</p>
                                                <p class="card-text">{value.title}</p>
                                            </div>
                                        </div>
                                    )
                                }
                            )
                        }

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewPhoto