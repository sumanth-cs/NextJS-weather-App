import { useState } from 'react';

const SettingsDropdown = ({ widgets, onSave }) => {
  const [selectedWidgets, setSelectedWidgets] = useState(widgets);

  const handleWidgetToggle = (widgetName) => {
    const newWidgets = selectedWidgets.includes(widgetName)
      ? selectedWidgets.filter((name) => name !== widgetName)
      : [...selectedWidgets, widgetName];
    setSelectedWidgets(newWidgets);
  };

  const handleSave = () => {
    onSave(selectedWidgets);
  };

  return (
    <div className="settings-dropdown">
      <h2>Settings</h2>
      <ul>
        {Object.keys(widgets).map((widgetName) => (
          <li key={widgetName}>
            <label>
              <input
                type="checkbox"
                checked={selectedWidgets.includes(widgetName)}
                onChange={() => handleWidgetToggle(widgetName)}
              />
              {widgets[widgetName].label}
            </label>
          </li>
        ))}
      </ul>
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default SettingsDropdown;
