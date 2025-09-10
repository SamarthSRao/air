// Simple React app bundle
const { createElement: h, useState } = React;
const { createRoot } = ReactDOM;

// Icon components
const BikeIcon = ({ className }) => h('svg', { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" },
  h('path', { d: "M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0z" }),
  h('path', { d: "M12 1v6" }),
  h('path', { d: "M12 17v6" }),
  h('path', { d: "M4.22 4.22l4.24 4.24" }),
  h('path', { d: "M15.54 15.54l4.24 4.24" }),
  h('path', { d: "M1 12h6" }),
  h('path', { d: "M17 12h6" }),
  h('path', { d: "M4.22 19.78l4.24-4.24" }),
  h('path', { d: "M15.54 8.46l4.24-4.24" })
);

const CarIcon = ({ className }) => h('svg', { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" },
  h('path', { d: "M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H8.4a1 1 0 0 0-.8.4L5 11l-2.18.85A1 1 0 0 0 2 12.85V16h3" }),
  h('path', { d: "M6 8h12" }),
  h('path', { d: "M6 12h12" }),
  h('circle', { cx: "6.5", cy: "16.5", r: "1.5" }),
  h('circle', { cx: "17.5", cy: "16.5", r: "1.5" })
);

const RecycleIcon = ({ className }) => h('svg', { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" },
  h('path', { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }),
  h('path', { d: "M21 3v5h-5" }),
  h('path', { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }),
  h('path', { d: "M3 21v-5h5" })
);

const TreePineIcon = ({ className }) => h('svg', { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" },
  h('path', { d: "M17 8C8 10 5.9 16.17 3.82 21.34" }),
  h('path', { d: "M2 12h20" }),
  h('path', { d: "M10 8c8.5 0 10.5 6 11 12" })
);

const ZapIcon = ({ className }) => h('svg', { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" },
  h('path', { d: "M13 2L3 14h9l-1 8 10-12h-9l1-8z" })
);

const LogOutIcon = ({ className }) => h('svg', { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" },
  h('path', { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
  h('polyline', { points: "16,17 21,12 16,7" }),
  h('line', { x1: "21", y1: "12", x2: "9", y2: "12" })
);
// Plain JS implementation of the React App logic
// Assumes there is a <div id="root"></div> in index.html

function renderApp() {
  const root = document.getElementById('root');
  root.innerHTML = '';

  // State
  let userId = window._userId || '';
  let input = window._input || '';

  const appDiv = document.createElement('div');
  appDiv.className = 'App';

  const h1 = document.createElement('h1');
  h1.textContent = 'My Application';
  appDiv.appendChild(h1);

  if (!userId) {
    // Login form
    const inputEl = document.createElement('input');
    inputEl.type = 'text';
    inputEl.placeholder = 'Enter User ID';
    inputEl.value = input;
    inputEl.addEventListener('input', (e) => {
      window._input = e.target.value;
    });

    const btn = document.createElement('button');
    btn.textContent = 'Login';
    btn.onclick = () => {
      window._userId = window._input || '';
      renderApp();
    };

    appDiv.appendChild(inputEl);
    appDiv.appendChild(btn);
  } else {
    // Logged in view
    const p = document.createElement('p');
    p.innerHTML = `Logged in as: <b>${userId}</b>`;
    appDiv.appendChild(p);

    // UserActivity component placeholder
    const userActivityDiv = document.createElement('div');
    userActivityDiv.id = 'user-activity';
    appDiv.appendChild(userActivityDiv);

    // Simulate UserActivity component
    renderUserActivity(userId);
  }

  root.appendChild(appDiv);
}

function renderUserActivity(userId) {
  const div = document.getElementById('user-activity');
  if (div) {
    div.innerHTML = `<p>User Activity for <b>${userId}</b> (placeholder)</p>`;
    // You can expand this to fetch and display real user activity
  }
}

// Initial render
window.addEventListener('DOMContentLoaded', renderApp);
const Progress = ({ value }) => 
  h('div', { className: "w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700" },
    h('div', { 
      className: "bg-blue-600 h-2.5 rounded-full transition-all duration-300",
      style: { width: `${value}%` }
    })
  );

// Tabs components
const Tabs = ({ value, onValueChange, children, className = "" }) => 
  h('div', { className },
    React.Children.map(children, (child) =>
      React.cloneElement(child, { activeTab: value, setActiveTab: onValueChange })
    )
  );

const TabsList = ({ children, className = "", activeTab, setActiveTab }) => 
  h('div', { className: `inline-flex h-10 items-center justify-center rounded-md p-1 text-muted-foreground ${className}` },
    React.Children.map(children, (child) =>
      React.cloneElement(child, { activeTab, setActiveTab })
    )
  );

const TabsTrigger = ({ value, children, activeTab, setActiveTab }) => 
  h('button', {
    className: `inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
      activeTab === value ? "bg-background text-foreground shadow-sm bg-gray-800 text-white" : "text-gray-400"
    }`,
    onClick: () => setActiveTab(value)
  }, children);

const TabsContent = ({ value, children, activeTab }) => 
  activeTab === value ? 
    h('div', { className: "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" }, children) : 
    null;

// AqiRewards component
const AqiRewards = () => {
  const [userPoints] = useState(320);
  const [activities] = useState([
    { id: 1, name: "Cycling", icon: BikeIcon, completed: true, points: 50 },
    { id: 2, name: "Public Transport", icon: CarIcon, completed: false, points: 30 },
    { id: 3, name: "Recycling", icon: RecycleIcon, completed: true, points: 40 },
    { id: 4, name: "Plant a Tree", icon: TreePineIcon, completed: false, points: 100 },
    { id: 5, name: "Energy Saving", icon: ZapIcon, completed: true, points: 25 },
  ]);
  const pointsToNextLevel = 500 - userPoints > 0 ? 500 - userPoints : 0;
  const progress = Math.min((userPoints / 500) * 100, 100);

  return h('div', { className: "space-y-6" },
    h('div', null,
      h('h2', { className: "text-xl font-bold" }, `Your Points: ${userPoints}`),
      h(Progress, { value: progress }),
      h('p', { className: "text-gray-400 mt-2" }, `${pointsToNextLevel} points to next level!`)
    ),
    h('div', null,
      h('h3', { className: "font-semibold mb-2" }, "Activities"),
      h('ul', { className: "space-y-2" },
        activities.map((a) => 
          h('li', {
            key: a.id,
            className: `flex items-center gap-3 p-2 rounded ${
              a.completed ? "bg-green-900" : "bg-gray-800"
            }`
          },
            h(a.icon, { className: "w-5 h-5" }),
            h('span', null, a.name),
            h('span', { className: "ml-auto text-xs" }, `${a.points} pts`),
            a.completed && h('span', { className: "ml-2 text-green-400 text-xs" }, "Completed")
          )
        )
      )
    )
  );
};

// AqiPredictor component
const AqiPredictor = () => {
  const [pm25, setPm25] = useState(15);
  const [pm10, setPm10] = useState(30);
  const [prediction, setPrediction] = useState(null);
  const [aqiCategory, setAqiCategory] = useState(null);

  const predictAqi = () => {
    const calculatedAqi = Math.round(pm25 * 2.5 + pm10 * 0.5);
    setPrediction(calculatedAqi);

    if (calculatedAqi <= 50) {
      setAqiCategory({ category: "Good", color: "bg-green-500" });
    } else if (calculatedAqi <= 100) {
      setAqiCategory({ category: "Moderate", color: "bg-yellow-500" });
    } else if (calculatedAqi <= 150) {
      setAqiCategory({ category: "Unhealthy for Sensitive Groups", color: "bg-orange-500" });
    } else {
      setAqiCategory({ category: "Unhealthy", color: "bg-red-500" });
    }
  };

  return h('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
    h('div', null,
      h('label', { className: "block mb-2" }, "PM2.5"),
      h('input', {
        type: "number",
        value: pm25,
        onChange: (e) => setPm25(Number(e.target.value)),
        className: "w-full p-2 rounded bg-gray-800 border border-gray-600 text-white mb-4"
      }),
      h('label', { className: "block mb-2" }, "PM10"),
      h('input', {
        type: "number",
        value: pm10,
        onChange: (e) => setPm10(Number(e.target.value)),
        className: "w-full p-2 rounded bg-gray-800 border border-gray-600 text-white mb-4"
      }),
      h('button', {
        onClick: predictAqi,
        className: "bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2"
      }, "Predict AQI")
    ),
    h('div', null,
      prediction !== null && h('div', { className: "p-4 rounded bg-gray-800 mt-4" },
        h('div', { className: `w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold ${aqiCategory?.color}` }, prediction),
        h('div', { className: "text-center text-lg font-semibold" }, aqiCategory?.category)
      )
    )
  );
};

// AqiChart component (simplified without recharts)
const AqiChart = () => {
  const stateData = [
    { name: "Delhi", aqi: 285, color: "#ef4444" },
    { name: "Maharashtra", aqi: 120, color: "#f97316" },
    { name: "Karnataka", aqi: 85, color: "#84cc16" },
    { name: "Tamil Nadu", aqi: 65, color: "#84cc16" },
    { name: "West Bengal", aqi: 155, color: "#ef4444" },
    { name: "Gujarat", aqi: 110, color: "#f97316" },
  ];

  return h('div', { className: "bg-gray-800 border border-gray-700 rounded-lg p-6" },
    h('h3', { className: "text-xl font-bold mb-4" }, "State AQI Comparison"),
    h('div', { className: "space-y-2" },
      stateData.map((state, index) => 
        h('div', { key: index, className: "flex items-center justify-between p-2 rounded" },
          h('span', { className: "text-white" }, state.name),
          h('div', { className: "flex items-center gap-2" },
            h('div', { 
              className: "w-4 h-4 rounded", 
              style: { backgroundColor: state.color } 
            }),
            h('span', { className: "text-white font-bold" }, state.aqi)
          )
        )
      )
    )
  );
};

// TemperatureSearch component
const TemperatureSearch = () => {
  const [city, setCity] = useState("Bengaluru");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchTemperature = async (cityName = null) => {
    const searchCity = cityName || city;
    
    if (!searchCity.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const response = await fetch(`/api/temperature?city=${encodeURIComponent(searchCity)}`);
      const data = await response.json();
      
      if (response.ok) {
        setWeatherData(data);
      } else {
        throw new Error(data.error || 'Failed to fetch temperature data');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const quickSearch = (cityName) => {
    setCity(cityName);
    searchTemperature(cityName);
  };

  return h('div', { className: "bg-gray-800 border border-gray-700 rounded-lg p-6" },
    h('h3', { className: "text-xl font-bold mb-4" }, "🌡️ Temperature Search"),
    
    h('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
      h('div', null,
        h('label', { className: "block mb-2 font-semibold" }, "Search City Temperature"),
        h('input', {
          type: "text",
          value: city,
          onChange: (e) => setCity(e.target.value),
          placeholder: "Enter city name (e.g., Bengaluru, Mumbai, Delhi)",
          className: "w-full p-2 rounded bg-gray-700 border border-gray-600 text-white mb-3"
        }),
        h('button', {
          onClick: () => searchTemperature(),
          className: "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        }, "🔍 Search Temperature"),
        
        h('div', { className: "mt-4" },
          h('p', { className: "text-sm text-gray-400 mb-2" }, "Quick Search:"),
          h('div', { className: "flex flex-wrap gap-2" },
            h('button', {
              onClick: () => quickSearch('Bengaluru'),
              className: "bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
            }, "🌴 Bengaluru"),
            h('button', {
              onClick: () => quickSearch('Mumbai'),
              className: "bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
            }, "🏙️ Mumbai"),
            h('button', {
              onClick: () => quickSearch('Delhi'),
              className: "bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
            }, "🏛️ Delhi"),
            h('button', {
              onClick: () => quickSearch('Chennai'),
              className: "bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
            }, "🏖️ Chennai")
          )
        )
      ),
      
      h('div', null,
        loading && h('div', { className: "text-center py-8" },
          h('div', { className: "text-lg mb-2" }, "🔄 Loading temperature data..."),
          h('div', { className: "text-gray-400" }, "Please wait while we fetch the weather information")
        ),
        
        error && h('div', { className: "text-center py-8 text-red-400" },
          h('div', { className: "text-lg mb-2" }, "❌ Error"),
          h('div', null, error)
        ),
        
        weatherData && !loading && h('div', { className: "text-center" },
          h('div', { className: "text-5xl font-bold mb-2 text-blue-400" }, `${weatherData.temperature}°C`),
          h('div', { className: "text-lg font-semibold mb-1" }, `${weatherData.city}, ${weatherData.country}`),
          h('div', { className: "text-gray-400 mb-4" }, weatherData.condition),
          
          h('div', { className: "grid grid-cols-2 gap-3 mt-4" },
            h('div', { className: "bg-gray-700 p-3 rounded text-center" },
              h('div', { className: "text-xs text-gray-400 mb-1" }, "HUMIDITY"),
              h('div', { className: "text-lg font-bold" }, `${weatherData.humidity}%`)
            ),
            h('div', { className: "bg-gray-700 p-3 rounded text-center" },
              h('div', { className: "text-xs text-gray-400 mb-1" }, "WIND SPEED"),
              h('div', { className: "text-lg font-bold" }, `${weatherData.wind_speed} km/h`)
            )
          ),
          
          h('div', { className: "mt-3 text-xs text-gray-500" },
            `Last updated: ${new Date(weatherData.last_updated).toLocaleString()}`
          )
        )
      )
    )
  );
};

// Dashboard component
const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("rewards");

  return h('div', { className: "min-h-screen bg-black text-white" },
    h('div', { className: "flex justify-between items-center p-6" },
      h('h1', { className: "text-3xl font-bold" }, "AQI Dashboard"),
      h('button', {
        className: "flex items-center gap-2 px-4 py-2 bg-gray-800 rounded hover:bg-gray-700",
        onClick: onLogout
      },
        h(LogOutIcon, { className: "w-5 h-5" }),
        "Logout"
      )
    ),
    h(Tabs, { value: activeTab, onValueChange: setActiveTab, className: "px-6" },
      h(TabsList, null,
        h(TabsTrigger, { value: "rewards" }, "Rewards"),
        h(TabsTrigger, { value: "predictor" }, "Predictor"),
        h(TabsTrigger, { value: "chart" }, "Chart"),
        h(TabsTrigger, { value: "temperature" }, "Temperature")
      ),
      h(TabsContent, { value: "rewards" }, h(AqiRewards)),
      h(TabsContent, { value: "predictor" }, h(AqiPredictor)),
      h(TabsContent, { value: "chart" }, h(AqiChart)),
      h(TabsContent, { value: "temperature" }, h(TemperatureSearch))
    )
  );
};

// LoginPage component
const LoginPage = ({ onLogin }) => 
  h('div', { className: "min-h-screen bg-black text-white flex items-center justify-center" },
    h('div', { className: "bg-gray-800 p-8 rounded-lg max-w-md w-full" },
      h('h1', { className: "text-3xl font-bold text-center mb-6" }, "AQI Dashboard"),
      h('p', { className: "text-gray-400 text-center mb-6" }, "Welcome to the AQI Dashboard. Click below to continue."),
      h('button', {
        className: "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded",
        onClick: onLogin
      }, "Login")
    )
  );

// Main App component
const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  return isAuthenticated ? 
    h(Dashboard, { onLogout: () => setIsAuthenticated(false) }) : 
    h(LoginPage, { onLogin: () => setIsAuthenticated(true) });
};

// Render the app
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(h(App));
} else {
  console.error('Root element not found');
}
