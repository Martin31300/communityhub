import { Form } from 'react-bootstrap';

// Champ de formulaire réutilisable branché sur react-hook-form
export default function Field({ label, name, register, errors, rules = {}, as, children, ...props }) {
  return (
    <Form.Group className="mb-3" controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control as={as} isInvalid={!!errors?.[name]} {...register(name, rules)} {...props}>
        {children}
      </Form.Control>
      <Form.Control.Feedback type="invalid">{errors?.[name]?.message}</Form.Control.Feedback>
    </Form.Group>
  );
}
