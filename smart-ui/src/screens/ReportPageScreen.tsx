import React from 'react'
import TopBar from "../components/TopBar/TopBar";
import { CardsGroup } from '../components/CardsGroup/CardsGroup';
import ImageReview from '../components/ImageReview/ImageReview';
import './ReportPageScreen.css';

export const ReportPageScreen = () => {
  return (
    <div className="report-page-container">
      <TopBar />
      <div className="card-image-container" >
        <CardsGroup />
        <ImageReview />
      </div>
    </div>
  )
}
