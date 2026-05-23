import { useState } from 'react';
import SettingsDropdown from './SettingDropdown';


const SettingsButton = ({ widgets, onSave }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="settings-button">
      <button onClick={handleToggle}>
        Settings
      </button>
      {isOpen && <SettingsDropdown widgets={widgets} onSave={onSave} />}
    </div>
  );
};

export default SettingsButton;
