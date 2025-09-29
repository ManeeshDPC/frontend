"use client";
import React, { useState, useEffect } from 'react';
import useUserStore from '../store/userStore'; // Adjust path as needed

interface UserReview {
  id: number;
  rating: string;
  review_text: string;
  created_at: string;
  company_name: string;
  company_id: number;
}

const MyReviews = () => {
  const user = useUserStore((state) => state.user);
  const [reviews, setReviews] = useState<UserReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);

  useEffect(() => {
    if (user?.id) {
      fetchUserReviews();
    }
  }, [user?.id]);

  const fetchUserReviews = async () => {
    if (!user?.id) return;
    
    try {
      const response = await fetch(`http://localhost:3001/api/review/user/${user.id}`, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error('Error fetching user reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId: number) => {
  if (!confirm('Are you sure you want to delete this review?')) {
    return;
  }

  if (!user?.id) {
    alert('User not found. Please refresh the page.');
    return;
  }

  setDeleteLoading(reviewId);
  
  try {
    const response = await fetch(`http://localhost:3001/api/review/${reviewId}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userId: user.id })
    });

    if (response.ok) {
      // Remove the deleted review from the list
      setReviews(reviews.filter(review => review.id !== reviewId));
      alert('Review deleted successfully!');
    } else {
      const error = await response.json();
      alert(error.error || 'Failed to delete review');
    }
  } catch (error) {
    console.error('Error deleting review:', error);
    alert('Failed to delete review');
  } finally {
    setDeleteLoading(null);
  }
};


  if (loading) {
    return <div className="p-6">Loading your reviews...</div>;
  }

  if (!user) {
    return <div className="p-6">Please sign in to view your reviews.</div>;
  }

  return (
    <div className="">
      <h2 className="text-[2.3vw] font-bold mb-6">My Reviews</h2>
      
      {reviews.length === 0 ? (
        <div className="text-gray-500 text-center text-[1.2vw] py-8">
          <p>You haven't written any reviews yet.</p>
        </div>
      ) : (
        <div className="space-y-[2vw] mb-[5vw]">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg border shadow-sm w-[65vw]">
              <div className="flex justify-between items-start p-[1vw]">
                <div>
                  <h3 className="text-[1.5vw] font-semibold text-blue-600">
                    {review.company_name}
                  </h3>
                  <p className="text-[1.5vw] text-gray-500">
                    {new Date(review.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex items-center">
                    <span className="text-[1.2vw] font-medium">Rating: </span>
                    <span className="text-yellow-500 text-[1vw]">
                      {'★'.repeat(Number(review.rating))}
                      {'☆'.repeat(5 - Number(review.rating))}
                    </span>
                    <span className="ml-1 text-[1vw]">({review.rating}/5)</span>
                  </div>
                  <button
                    onClick={() => handleDeleteReview(review.id)}
                    disabled={deleteLoading === review.id}
                    className="bg-red-500 hover:bg-red-600 cursor-pointer text-white px-[1vw] text-[1.2vw] py-[0.5vw] ml-[1.5vw] rounded disabled:opacity-50"
                  >
                    {deleteLoading === review.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded p-4">
                <p className="text-gray-700 leading-relaxed text-[1.5vw]">
                  "{review.review_text}"
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReviews;
