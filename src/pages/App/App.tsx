import { Certifications } from "../Certifications/Certifications";
import { Contact } from "../Contact/Contact";
import { Educations } from "../Educations/Educations";
import { Experiences } from "../Experiences/Experiences";
import { Expertise } from "../Expertise/Expertise";
import { Introduction } from "../Introduction/Introduction";
import { Projects } from "../Projects/Projects";
import { Skills } from "../Skills/Skills";
import { Stack } from "../Stack/Stack";

export const App = () => {
    // #3C3A40 - gray
    // #0B0B0D - black
    // #465956 - green
    // #8C544F - brown
    // #D9D7D7 - light gray

    return (
        <div className="container mx-auto w-full">
            <Introduction />
            <Expertise />
            <Stack />
            <Experiences />
			<Projects />
			<Skills />
			<Educations />
			<Certifications />
			<Contact />
        </div>
    );
};
