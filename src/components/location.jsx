function LocationInfo({ lat, lon }) {
  return (
    <div className="location">
      <p>Latitude: {lat}</p>
      <p>Longitude: {lon}</p>
    </div>
  );
}

export default LocationInfo;
