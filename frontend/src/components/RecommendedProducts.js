import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import LoadingBox from './LoadingBox';
import MessageBox from './MessageBox';
import Rating from './Rating';

export default function RecommendedProducts({ cartItems, onAddToCart }) {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!cartItems || cartItems.length === 0) {
        setRecommendations([]);
        return;
      }

      setLoading(true);
      setError('');
      try {
        // Encode cart items for query parameter
        const cartItemsQuery = encodeURIComponent(JSON.stringify(cartItems));
        const { data } = await axios.get(
          `/api/recommendations?cartItems=${cartItemsQuery}`
        );

        // Filter out items already in cart
        const cartItemIds = new Set(cartItems.map((item) => item._id));
        const filtered = data.recommendations.filter(
          (item) => !cartItemIds.has(item._id)
        );

        setRecommendations(filtered.slice(0, 3)); // Show top 3
      } catch (err) {
        console.error('Error fetching recommendations:', err);
        // Don't show error to user - this is a nice-to-have feature
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [cartItems]);

  if (!cartItems || cartItems.length === 0) {
    return null;
  }

  if (loading) {
    return (
      <div className="my-4">
        <h4>AI-Powered Recommendations</h4>
        <LoadingBox></LoadingBox>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-4">
        <h4>AI-Powered Recommendations</h4>
        <MessageBox variant="warning">
          Could not load recommendations
        </MessageBox>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="my-4">
      <h4>🤖 AI-Powered Recommendations</h4>
      <p className="text-muted">
        Based on items in your cart, you might also like:
      </p>
      <Row>
        {recommendations.map((product) => (
          <Col key={product._id} sm={12} lg={4} className="mb-3">
            <Card>
              <Link to={`/product/${product.slug}`}>
                <Card.Img
                  variant="top"
                  src={product.image}
                  alt={product.name}
                  style={{ maxHeight: '200px', objectFit: 'cover' }}
                />
              </Link>
              <Card.Body>
                <Link to={`/product/${product.slug}`}>
                  <Card.Title>{product.name}</Card.Title>
                </Link>
                <Rating
                  rating={product.rating}
                  numReviews={product.numReviews}
                ></Rating>
                <Card.Text>${product.price}</Card.Text>
                {product.countInStock > 0 ? (
                  <Button
                    onClick={() => onAddToCart(product)}
                    variant="light"
                    size="sm"
                  >
                    Add to Cart
                  </Button>
                ) : (
                  <Button variant="light" size="sm" disabled>
                    Out of Stock
                  </Button>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
