import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout description="Explore ConvoEd guides and video tutorials for teachers designing conversational activities and students taking part by voice or text.">
      <main className={styles.home}>
        <header className={styles.hero}>
          <div>
            <h1>Teachers' Assistant for Conversational Learning</h1>
            <p>Teachers design the activity. ConvoEd guides each student through a conversation, asking follow-up questions as they explain their thinking.</p>
            <Link className={styles.start} to="/docs/intro">See how ConvoEd works →</Link>
          </div>
          <img src="/img/hero.png" alt="" />
        </header>
        <div className={styles.guides}>
          <Link to="/docs/teachers/managing-classes">
            <h2>Teachers</h2>
            <p>Set up a class, create activities and review conversations to give feedback.</p>
            <span>Explore teacher guides →</span>
          </Link>
          <Link to="/docs/students/completing-an-activity">
            <h2>Students</h2>
            <p>Find an activity, respond by voice or text and check that your work is complete.</p>
            <span>Read the student guide →</span>
          </Link>
        </div>
      </main>
    </Layout>
  );
}
