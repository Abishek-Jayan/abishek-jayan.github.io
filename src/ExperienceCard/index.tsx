const ExperienceCard = (data: {
  "company": string,
  "title": string,
  "duration": string,
  "location": string,
  "point1"?: string,
  "point2"?: string,
  "point3"?: string
}) => {
    return(<div>
    <p>{data.company}</p>
    <p>{data.title}</p>
    <p>{data.duration}</p>
    {data.point1 && <p>{data.point1}</p>}
    {data.point2 && <p>{data.point2}</p>}
    {data.point3 && <p>{data.point3}</p>}
    </div>)
};

export default ExperienceCard;