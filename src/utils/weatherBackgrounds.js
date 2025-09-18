// Dynamic weather backgrounds with animated elements
export function getBackground(condition, timeOfDay) {
  if (!condition) return getCloudyBackground(timeOfDay);

  const cond = condition.toLowerCase();

  if (cond.includes("clear") || cond.includes("sunny"))
    return getSunnyBackground(timeOfDay);
  if (cond.includes("cloud"))
    return getCloudyBackground(timeOfDay);
  if (cond.includes("rain"))
    return getRainyBackground(timeOfDay);
  if (cond.includes("snow"))
    return getSnowyBackground(timeOfDay);
  if (cond.includes("thunder") || cond.includes("storm"))
    return getStormyBackground(timeOfDay);
  if (cond.includes("mist") || cond.includes("fog"))
    return getFoggyBackground(timeOfDay);

  return getCloudyBackground(timeOfDay);
}

export function getTimeOfDay(timezone = null) {
  let hour;
  
  if (timezone !== null) {
    // Calculate time in the specified timezone
    const currentTime = new Date();
    const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    const cityTime = new Date(utcTime + timezone * 1000);
    hour = cityTime.getHours();
  } else {
    // Use local time as fallback
    hour = new Date().getHours();
  }
  
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}

function getSunnyBackground(timeOfDay = 'day') {
  switch (timeOfDay) {
    case 'morning':
      return `linear-gradient(135deg, 
        #FFE4B5 0%, 
        #FFA07A 20%, 
        #FF7F50 40%, 
        #87CEEB 60%, 
        #4682B4 100%)`;
    case 'day':
      return `linear-gradient(135deg, 
        #87CEEB 0%, 
        #98D8E8 25%, 
        #B0E0E6 50%, 
        #87CEEB 75%, 
        #4682B4 100%)`;
    case 'evening':
      return `linear-gradient(135deg, 
        #FF6B6B 0%, 
        #FF8E53 25%, 
        #FF6B9D 50%, 
        #4ECDC4 75%, 
        #45B7D1 100%)`;
    case 'night':
      return `linear-gradient(135deg, 
        #0F0C29 0%, 
        #24243e 25%, 
        #302B63 50%, 
        #0F0C29 75%, 
        #000000 100%)`;
    default:
      return getSunnyBackground('day');
  }
}

function getCloudyBackground(timeOfDay = 'day') {
  switch (timeOfDay) {
    case 'morning':
      return `linear-gradient(135deg, 
        #B0C4DE 0%, 
        #87CEEB 25%, 
        #778899 50%, 
        #696969 75%, 
        #2F4F4F 100%)`;
    case 'day':
      return `linear-gradient(135deg, 
        #2C3E50 0%, 
        #34495E 25%, 
        #5D6D7E 50%, 
        #85929E 75%, 
        #AEB6BF 100%)`;
    case 'evening':
      return `linear-gradient(135deg, 
        #8B4513 0%, 
        #A0522D 25%, 
        #2F4F4F 50%, 
        #696969 75%, 
        #2C3E50 100%)`;
    case 'night':
      return `linear-gradient(135deg, 
        #191970 0%, 
        #2F2F4F 25%, 
        #483D8B 50%, 
        #2F2F4F 75%, 
        #000000 100%)`;
    default:
      return getCloudyBackground('day');
  }
}

function getRainyBackground(timeOfDay = 'day') {
  switch (timeOfDay) {
    case 'morning':
      return `linear-gradient(135deg, 
        #4A5568 0%, 
        #2D3748 25%, 
        #1A202C 50%, 
        #2D3748 75%, 
        #4A5568 100%)`;
    case 'day':
      return `linear-gradient(135deg, 
        #1B2631 0%, 
        #2E4057 25%, 
        #34495E 50%, 
        #5D6D7E 75%, 
        #85929E 100%)`;
    case 'evening':
      return `linear-gradient(135deg, 
        #2C1810 0%, 
        #1B2631 25%, 
        #2E4057 50%, 
        #34495E 75%, 
        #2C3E50 100%)`;
    case 'night':
      return `linear-gradient(135deg, 
        #0B0B0F 0%, 
        #1B1B2F 25%, 
        #2C2C54 50%, 
        #1B1B2F 75%, 
        #000000 100%)`;
    default:
      return getRainyBackground('day');
  }
}

function getSnowyBackground(timeOfDay = 'day') {
  switch (timeOfDay) {
    case 'morning':
      return `linear-gradient(135deg, 
        #F0F8FF 0%, 
        #E6E6FA 25%, 
        #D3D3D3 50%, 
        #B0C4DE 75%, 
        #87CEEB 100%)`;
    case 'day':
      return `linear-gradient(135deg, 
        #E8F6F3 0%, 
        #D5DBDB 25%, 
        #AEB6BF 50%, 
        #85929E 75%, 
        #5D6D7E 100%)`;
    case 'evening':
      return `linear-gradient(135deg, 
        #F5F5DC 0%, 
        #E0E0E0 25%, 
        #C0C0C0 50%, 
        #A9A9A9 75%, 
        #696969 100%)`;
    case 'night':
      return `linear-gradient(135deg, 
        #2F4F4F 0%, 
        #36454F 25%, 
        #708090 50%, 
        #36454F 75%, 
        #1C1C1C 100%)`;
    default:
      return getSnowyBackground('day');
  }
}

function getStormyBackground(timeOfDay = 'day') {
  switch (timeOfDay) {
    case 'morning':
      return `linear-gradient(135deg, 
        #2F4F4F 0%, 
        #1B2631 25%, 
        #0B1426 50%, 
        #1B2631 75%, 
        #2C3E50 100%)`;
    case 'day':
      return `linear-gradient(135deg, 
        #0B1426 0%, 
        #1B2631 25%, 
        #2C3E50 50%, 
        #34495E 75%, 
        #5D6D7E 100%)`;
    case 'evening':
      return `linear-gradient(135deg, 
        #1C0A00 0%, 
        #0B1426 25%, 
        #1B2631 50%, 
        #2C3E50 75%, 
        #34495E 100%)`;
    case 'night':
      return `linear-gradient(135deg, 
        #000000 0%, 
        #0B0B0F 25%, 
        #1B1B2F 50%, 
        #0B0B0F 75%, 
        #000000 100%)`;
    default:
      return getStormyBackground('day');
  }
}

function getFoggyBackground(timeOfDay = 'day') {
  switch (timeOfDay) {
    case 'morning':
      return `linear-gradient(135deg, 
        #F5F5F5 0%, 
        #E0E0E0 25%, 
        #D3D3D3 50%, 
        #C0C0C0 75%, 
        #A9A9A9 100%)`;
    case 'day':
      return `linear-gradient(135deg, 
        #D5DBDB 0%, 
        #AEB6BF 25%, 
        #85929E 50%, 
        #5D6D7E 75%, 
        #34495E 100%)`;
    case 'evening':
      return `linear-gradient(135deg, 
        #D2B48C 0%, 
        #BC9A6A 25%, 
        #A0522D 50%, 
        #8B4513 75%, 
        #654321 100%)`;
    case 'night':
      return `linear-gradient(135deg, 
        #36454F 0%, 
        #2F4F4F 25%, 
        #708090 50%, 
        #2F4F4F 75%, 
        #1C1C1C 100%)`;
    default:
      return getFoggyBackground('day');
  }
}
