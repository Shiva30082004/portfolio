import Project from './Project';

function ProjectList() {
    return (
        <div className="font-space my-9">
            <p className="text-lg sm:text-xl mb-2 font-light tracking-widest">PROJECTS</p>
            <div className="flex flex-col">
                <Project name="Digital Clinic Management System" link="https://github.com/Shiva30082004/digital-clinic-management" description="A full-stack healthcare management platform that streamlines patient records, appointment scheduling, consultations, billing, and clinical analytics for multi-doctor clinics." tools={["React", "Next.js", "TypeScript", "MySQL", "REST APIs", "Database Design", "Chart.js", "Google Cloud Platform"]} />
                <Project name="Wanderlust - Vacation Rental" link="https://github.com/Shiva30082004/wanderlust-vacation-rental" description="A full-stack vacation rental platform that enables users to discover, list, and book properties with secure authentication, interactive maps, and user reviews." tools={["Node.js", "Express.js", "MongoDB", "JavaScript", "EJS", "Bootstrap", "Authentication", "Authorization"]} />
                <Project name="NFL Play Predictor" link="https://github.com/ohparekh/nfl-play-predictor" description="A machine learning system that analyzes historical NFL play-by-play data and predict play type and direction before the snap." tools={["Python", "Scikit-learn", "Pandas", "Gradient Boosting", "Logistic Regression", "Model Evaluation"]} />
                <Project name="CardioSense - Heart Disease Risk Predictor" link="https://github.com/Shiva30082004/cardiosense-ml" description="An end-to-end machine learning application that estimates heart disease risk based on clinical and demographic data through an interactive prediction interface." tools={["Python", "Scikit-learn", "Random Forest", "Pandas", "FastAPI", "Streamlit", "Pydantic"]} hr={1}/>
            </div>
        </div>
    )
}
export default ProjectList;