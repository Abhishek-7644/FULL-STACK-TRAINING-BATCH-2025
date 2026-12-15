import { fiamaImages } from '../../data/fiamaImages';
import { Tabs, Tab, Row, Col } from 'react-bootstrap';
import { FiAward } from 'react-icons/fi';
import { FaTrophy, FaMedal } from 'react-icons/fa';
const historyData = [
  {
    year: '1900',
    subtitle: '// Our History',
    title: 'We Started Our Journey.',
    icon: FiAward,
    image: 'ratio-4x3',
  },
  {
    year: '1940',
    subtitle: '// Get rewards',
    title: 'It Was An Sweet Journey Time.',
    icon: FiAward,
    image: 'ratio-4x3',
  },
  {
    year: '2000',
    subtitle: '// Get rewards',
    title: 'It Was An Sweet Journey Time.',
    icon: FaMedal,
    image: 'ratio-4x3',
  },
  {
    year: '2010',
    subtitle: '// Get rewards',
    title: 'It Was An Sweet Journey Time.',
    icon: FiAward,
    image: 'ratio-4x3',
  },
  {
    year: '2020',
    subtitle: '// Get rewards',
    title: 'It Was An Sweet Journey Time.',
    icon: FaTrophy,
    image: 'ratio-4x3',
  },
];
historyData.forEach((item, index) => { item.src = fiamaImages.blog[index % fiamaImages.blog.length]; });
function HistoryContent({ item }) {
  const HistoryIcon = item.icon;
  return (
    <Row className="align-items-center g-4 py-4">
      <Col lg={6}>
        <div className="position-relative">
          <div className={`ratio ${item.image} overflow-hidden rounded`}><img src={item.src} alt={item.title} className="w-100 h-100" style={{ objectFit: "cover" }} loading="lazy" /></div>
          <div
            className="position-absolute top-50 start-50 translate-middle bg-white rounded-circle shadow d-flex align-items-center justify-content-center"
            style={{ width: 75, height: 75 }}
          >
            <HistoryIcon size={34} className="text-warning" />
          </div>
        </div>
      </Col>
      <Col lg={6}>
        <div className="px-lg-3">
          <p className="text-uppercase text-warning fw-semibold mb-2">
            {item.subtitle}
          </p>
          <h2 className="display-6 fw-semibold mb-3">
            {item.title}
          </h2>
          <p className="text-secondary mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore.
          </p>
          <p className="text-secondary mb-0">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </Col>
    </Row>
  );
}
export default function History() {
  return (
    <main>
      <section className="bg-light text-center py-5 mb-5">
        <div className="container">
          <h1 className="h2 mb-2">Our History</h1>
          <div className="small">
            <a href="/" className="text-decoration-none">Home</a>
            <span className="mx-2">/</span>
            History
          </div>
        </div>
      </section>
      <section className="container py-5">
        <div className="text-center mb-5">
          <p className="text-warning text-uppercase fw-semibold mb-2">
            // Our History
          </p>
          <h2 className="display-5 fw-semibold">
            Our Journey Through The Years
          </h2>
        </div>
        <Tabs
          defaultActiveKey="1940"
          id="fiama-history-tabs"
          className="justify-content-center text-uppercase fw-semibold"
          fill
        >
          {historyData.map((item) => (
            <Tab
              eventKey={item.year}
              title={item.year}
              key={item.year}
            >
              <HistoryContent item={item} />
            </Tab>
          ))}
        </Tabs>
      </section>
    </main>
  );
}

