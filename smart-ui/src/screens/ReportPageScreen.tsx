import React from 'react'
import TopBar from "../components/TopBar/TopBar";
import { CardsGroup } from '../components/CardsGroup/CardsGroup';

export const ReportPageScreen = () => {
  return (
    <div className="report-page-container">
        <TopBar />
        <CardsGroup />
    </div>
  )
}
