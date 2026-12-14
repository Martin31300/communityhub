import { Card } from 'react-bootstrap';

export default function SkillCard({ skill }) {
  return (
    <Card className="mb-2">
      <Card.Body>
        <Card.Title>{skill.title}</Card.Title>
        <Card.Text>{skill.description}</Card.Text>
        <Card.Subtitle className="text-muted">{skill.daily_price} € / jour</Card.Subtitle>
      </Card.Body>
    </Card>
  );
}
