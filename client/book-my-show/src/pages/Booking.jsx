import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleMovie } from "../calls/movieCall";
import { getShows } from "../calls/showCall";
import MovieInfo from "../components/booking/MovieInfo";
import DateSelector from "../components/booking/DateSelector";
import ShowList from "../components/booking/showList";

const Booking = () => {
  const param = useParams();
  const [movie, setMovie] = useState([]);
  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [show, setShows] = useState([]);
  const navigate = useNavigate()
  useEffect(() => {
    getMovie();
    getShowsByMovie();
  }, []);

  const getMovie = async () => {
    try {
      const response = await getSingleMovie(param.id);
      // console.log(response)
      setMovie(response.data);
    } catch (e) {
      console.log(e);
    }
  };
  const getShowsByMovie = async () => {
    try {
      let value = {
        movie: param.id,
        date: "2026-07-01",
      };
      const response = await getShows(value);
      setShows(response.data);
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div>
      <MovieInfo movie={movie} />
      <DateSelector
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />
        <ShowList
        theatres={show}
        onShowSelect={(show) => {
         navigate(`/bookingShow/${show._id}`)
        }}
      /> 
      
    </div>
  );
};

export default Booking;
