import ExperienceCard from "../ExperienceCard";
import experience from "../data/experience.json";

const data: {
    "company": string,
    "title": string,
    "duration": string,
    "location": string,
    "point1"?: string,
    "point2"?: string,
    "point3"?: string
  }[] = experience;
const Experience = () => {
    return <>
    {
        data.map((element)=> (<ExperienceCard {...element}/>))
    }
    </>
}

export default Experience;