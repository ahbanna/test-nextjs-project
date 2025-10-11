import styles from "./about.module.css";
export const metadata = {
  title: "About",
  description: "This is about page",
};
const AboutPage = () => {
  return (
    <div>
      <h2 className="text-4xl text-center font-bold">This is about page</h2>
      <h2 className={styles.heading}>This is about page</h2>
    </div>
  );
};

export default AboutPage;
