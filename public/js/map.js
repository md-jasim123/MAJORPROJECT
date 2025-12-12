
      maptilersdk.config.apiKey = mapToken;
      const map = new maptilersdk.Map({
        container: 'map', // container's id or the HTML element to render the map
        style: maptilersdk.MapStyle.STREETS,
        center: [20.593684, 78.96288],
      });

      