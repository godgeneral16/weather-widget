import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';
import styles from './styles.module.scss';

describe('Card', () => {
  it('renders with default props', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText('Content');
    expect(card).toHaveClass(styles.card);
  });

  it('renders with custom className', () => {
    render(<Card className="custom-class">Content</Card>);
    const card = screen.getByText('Content');
    expect(card).toHaveClass('custom-class');
  });

  it('renders with children', () => {
    render(
      <Card>
        <div>Child 1</div>
        <div>Child 2</div>
      </Card>
    );
    expect(screen.getByText('Child 1')).toBeInTheDocument();
    expect(screen.getByText('Child 2')).toBeInTheDocument();
  });
});

describe('CardHeader', () => {
  it('renders with content', () => {
    render(<CardHeader>Header Content</CardHeader>);
    const header = screen.getByText('Header Content');
    expect(header).toHaveClass(styles['card__header']);
  });

  it('renders with custom className', () => {
    render(<CardHeader className="custom-header">Header</CardHeader>);
    const header = screen.getByText('Header');
    expect(header).toHaveClass('custom-header');
  });
});

describe('CardBody', () => {
  it('renders with content', () => {
    render(<CardBody>Body Content</CardBody>);
    const body = screen.getByText('Body Content');
    expect(body).toHaveClass(styles['card__body']);
  });

  it('renders with custom className', () => {
    render(<CardBody className="custom-body">Body</CardBody>);
    const body = screen.getByText('Body');
    expect(body).toHaveClass('custom-body');
  });
});

describe('CardFooter', () => {
  it('renders with content', () => {
    render(<CardFooter>Footer Content</CardFooter>);
    const footer = screen.getByText('Footer Content');
    expect(footer).toHaveClass(styles['card__footer']);
  });

  it('renders with custom className', () => {
    render(<CardFooter className="custom-footer">Footer</CardFooter>);
    const footer = screen.getByText('Footer');
    expect(footer).toHaveClass('custom-footer');
  });
});

it('renders full card composition', () => {
  render(
    <Card>
      <CardHeader>Header</CardHeader>
      <CardBody>Body</CardBody>
      <CardFooter>Footer</CardFooter>
    </Card>
  );
  
  expect(screen.getByText('Header')).toBeInTheDocument();
  expect(screen.getByText('Body')).toBeInTheDocument();
  expect(screen.getByText('Footer')).toBeInTheDocument();
});

