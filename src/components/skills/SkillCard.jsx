import { Card } from 'react-bootstrap';

export default function SkillCard({ skill }) {
  return (
    <Card className="mb-3 ch-event">
      <Card.Body className="d-flex justify-content-between align-items-start gap-3">
        <div>
          <Card.Title as="h5">{skill.title}</Card.Title>
          <Card.Text className="text-muted mb-0">{skill.description}</Card.Text>
        </div>
        <span className="ch-chip text-nowrap">{skill.daily_price} € / jour</span>
      </Card.Body>
    </Card>
  );
}
