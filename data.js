// Estimated visit times in minutes. Map searches point to the venue or area.
const places = [
  ['market','Kimironko Market','Kigali','Markets',90,'Look for handwoven agaseke baskets and bolts of kitenge fabric. Start on the produce side and work your way toward the craft stalls.','Kimironko Market'],
  ['lake','Lake Muhazi','Rwamagana','Nature',120,'Spend a slow afternoon along the southern shore. Choose a lakeside venue before setting out and check access with your host.','Lake Muhazi Rwamagana'],
  ['coffee','Question Coffee','Kigali','Food & drink',45,'Pause for a cup of Rwandan coffee. Ask which region the beans came from and compare the notes as your cup cools.','Question Coffee Kigali'],
  ['skyline','Kigali at sunset','Kigali','Walks',60,'Take a late walk in the city centre as the light falls across the hills. Start along the pedestrian stretch of KN 4 Avenue.','Car Free Zone KN 4 Avenue'],
  ['art','Kaplaki Craft Village','Kigali','Culture',60,'Browse textiles, carvings and jewellery at your own pace. Ask the makers about the materials behind a favourite piece.','Kaplaki Craft Village'],
  ['fields','Eastern hills','Rwamagana','Walks',90,'Ask a local guide to suggest a public walking route through the hills outside town. Go early for softer light and stay off cultivated land.','Rwamagana District'],
  ['walk','Nyamirambo on foot','Kigali','Walks',120,'Explore the neighbourhood’s busy streets, bakeries and small workshops. Check with the Nyamirambo Women’s Center for guided walks.','Nyamirambo Women’s Center'],
  ['produce','Rwamagana Market','Rwamagana','Markets',60,'Visit the produce stalls in the morning. Pick out seasonal fruit and ask before taking photographs.','Rwamagana Market'],
  ['woods','Mount Kigali','Kigali','Nature',120,'Make time for an uphill walk and views over the city. Confirm a suitable trail and starting point with a local guide.','Mount Kigali'],
  ['food','Lunch in Rwamagana','Rwamagana','Food & drink',60,'Stop in the town centre for lunch. Look for a local buffet and try isombe, a dish made with cassava leaves.','Restaurants Rwamagana town'],
  ['dinner','Dinner in Kimihurura','Kigali','Food & drink',90,'End the day in Kimihurura. Pick a terrace and ask about the evening menu before settling in for dinner.','Restaurants Kimihurura'],
  ['road','Rwamagana town walk','Rwamagana','Walks',45,'Start near the town centre and follow the shopfronts toward the market. Leave time to stop for tea.','Rwamagana town centre']
].map(([id,name,city,category,minutes,description,map])=>({id,name,city,category,minutes,description,map}))
