const getItem = () => {
  const prevData = localStorage.getItem('cardData');
  const parsedData = JSON.parse(prevData);
  if (parsedData && parsedData.length) {
    return parsedData;
  } else {
    return [];
  }
};

const setItem = (id) => {
  const prevData = getItem();
  if (!prevData.includes(id)) {
    const newData = [...prevData, id];
    localStorage.setItem('cardData', JSON.stringify(newData));
  } else {
    alert('Item already completed');
  }
};

export { getItem, setItem };
