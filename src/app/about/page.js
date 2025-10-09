import styles from "./about.module.css";
const AboutPage = () => {
  return (
    <div>
      <h2 className="text-4xl text-center font-bold">This is about page</h2>
      <h2 className={styles.heading}>This is about page</h2>
    </div>
  );
};

export default AboutPage;
