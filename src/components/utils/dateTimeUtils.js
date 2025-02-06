// utils.js
export const formatDate = (dateString, options = { withTime: false }) => {
    const date = new Date(dateString);
  
    const day = date.getDate();
    const ordinalSuffix = (day) => {
      if (day > 3 && day < 21) return "th";
      switch (day % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };
  
    const formattedDate = `${day}${ordinalSuffix(day)} ${date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    })}`;
  
    if (options.withTime) {
      const time = date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      return `${formattedDate}, ${time}`;
    }
  
    return formattedDate;
  };
  