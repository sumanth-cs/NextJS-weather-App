import React from 'react'
import {AiOutlineSetting} from "react-icons/ai"
import SettingsButton from './SettingButton'

const Header = () => {
  return (
    <>
    <div className="header">
      <div className="title">
        <h1>widgets</h1>
      </div>
        <div className="setting">
          <SettingsButton/>
          <AiOutlineSetting/>
        </div>
    </div>
    </>
  )
}

export default Header