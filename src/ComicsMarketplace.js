import React, { useState } from 'react';
import { Search, Plus, X, Upload, MessageCircle, Check, XCircle } from 'lucide-react';

const mockComics = [
  {
    id: 1,
    title: 'Amazing Spider-Man #300',
    publisher: 'Marvel',
    issueNumber: '300',
    condition: 'Very Fine',
    askingPrice: 11000,
    marketPrice: 12500,
    currentBid: 9000,
    image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400',
    seller: 'ComicCollectorPH',
    sellerId: 'seller1',
    quantity: 1,
    status: 'Active',
    dateListed: 'Nov 20, 2025'
  },
  {
    id: 2,
    title: 'Detective Comics #27',
    publisher: 'DC Comics',
    issueNumber: '27',
    condition: 'Good',
    askingPrice: 320000,
    marketPrice: 350000,
    currentBid: 280000,
    image: 'https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=400',
    seller: 'ManilaComics',
    sellerId: 'seller2',
    quantity: 1,
    status: 'Offer Pending',
    dateListed: 'Nov 19, 2025'
  }
];

const mockOffers = [
  {
    id: 1,
    comicId: 2,
    comicTitle: 'Detective Comics #27',
    quantity: 1,
    offerAmount: 280000,
    dateOffered: 'Nov 21, 2025',
    buyer: '@juandc',
    buyerId: 'buyer1',
    seller: 'ManilaComics',
    status: 'pending'
  },
  {
    id: 2,
    comicId: 1,
    comicTitle: 'Amazing Spider-Man #300',
    quantity: 1,
    offerAmount: 11000,
    dateOffered: 'Nov 21, 2025',
    buyer: '@comicfan',
    buyerId: 'buyer2',
    seller: 'ComicCollectorPH',
    status: 'accepted'
  }
];

const mockSoldItems = [
  {
    id: 1,
    title: 'X-Men #1',
    quantity: 1,
    finalPrice: 42000,
    dateSold: 'Nov 18, 2025',
    buyer: '@marvelcollector'
  }
];

const conditions = ['Near Mint', 'Very Fine', 'Fine', 'Very Good', 'Good', 'Fair', 'Poor'];
const publishers = ['Marvel', 'DC Comics', 'Image', 'Dark Horse', 'IDW', 'Vertigo', 'Other'];

export default function ComicsMarketplace() {
  const [view, setView] = useState('buyer');
  const [comics, setComics] = useState(mockComics);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedComic, setSelectedComic] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');

  const [sellerTab, setSellerTab] = useState('listed');
  const [buyerTab, setBuyerTab] = useState('offers');
  const [offers, setOffers] = useState(mockOffers);

  const [newComic, setNewComic] = useState({
    title: '',
    publisher: '',
    issueNumber: '',
    condition: 'Near Mint',
    askingPrice: '',
    marketPrice: '',
    image: null,
    quantity: 1
  });

  const filteredComics = comics.filter(comic => {
    const matchesSearch = comic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comic.publisher.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewComic({ ...newComic, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTitleSearch = () => {
    if (!newComic.title) return;

    if (newComic.title.toLowerCase().includes('spider-man')) {
      setNewComic({
        ...newComic,
        publisher: 'Marvel',
        issueNumber: '300',
        marketPrice: '12500'
      });
    } else if (newComic.title.toLowerCase().includes('detective')) {
      setNewComic({
        ...newComic,
        publisher: 'DC Comics',
        issueNumber: '27',
        marketPrice: '350000'
      });
    }
  };

  const handleAddComic = () => {
    if (!newComic.title || !newComic.publisher || !newComic.askingPrice || !newComic.image) {
      alert('Please fill in all required fields');
      return;
    }
    const comic = {
      id: comics.length + 1,
      title: newComic.title,
      publisher: newComic.publisher,
      issueNumber: newComic.issueNumber,
      condition: newComic.condition,
      askingPrice: parseFloat(newComic.askingPrice),
      marketPrice: parseFloat(newComic.marketPrice) || 0,
      currentBid: null,
      image: newComic.image,
      seller: 'You',
      sellerId: 'currentUser',
      quantity: newComic.quantity,
      status: 'Active',
      dateListed: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setComics([comic, ...comics]);
    setNewComic({
      title: '',
      publisher: '',
      issueNumber: '',
      condition: 'Near Mint',
      askingPrice: '',
      marketPrice: '',
      image: null,
      quantity: 1
    });
    setView('sellerDashboard');
  };

  const handleShowDetails = (comic) => {
    setSelectedComic(comic);
    setOfferAmount(comic.currentBid ? comic.currentBid.toString() : comic.askingPrice.toString());
    setShowDetailsModal(true);
  };

  const handleSubmitOffer = () => {
    if (!offerAmount || parseFloat(offerAmount) <= 0) {
      alert('Please enter a valid offer amount');
      return;
    }

    const newOffer = {
      id: offers.length + 1,
      comicId: selectedComic.id,
      comicTitle: selectedComic.title,
      quantity: 1,
      offerAmount: parseFloat(offerAmount),
      dateOffered: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      buyer: '@you',
      buyerId: 'currentUser',
      seller: selectedComic.seller,
      status: 'pending'
    };

    setOffers([newOffer, ...offers]);

    const updatedComics = comics.map(c =>
      c.id === selectedComic.id
        ? { ...c, status: 'Offer Pending', currentBid: parseFloat(offerAmount) }
        : c
    );
    setComics(updatedComics);

    setShowDetailsModal(false);
    alert('Offer submitted! The seller will review your offer.');
  };

  const handleAcceptOffer = (offerId) => {
    setOffers(offers.map(o => o.id === offerId ? { ...o, status: 'accepted' } : o));
    alert('Offer accepted! Buyer can now chat with you on Messenger.');
  };

  const handleRejectOffer = (offerId) => {
    setOffers(offers.map(o => o.id === offerId ? { ...o, status: 'rejected' } : o));
    alert('Offer rejected.');
  };

  const handleChatOnMessenger = () => {
    window.open('https://m.me/', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">ComicsBS</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Buy & Sell Comics in the Philippines</p>
            </div>
            <div className="flex gap-1.5 sm:gap-2 w-full sm:w-auto">
              <button
                onClick={() => setView('buyer')}
                className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded transition-colors text-xs sm:text-sm ${
                  view === 'buyer' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                Browse
              </button>
              <button
                onClick={() => setView('buyerDashboard')}
                className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded transition-colors text-xs sm:text-sm ${
                  view === 'buyerDashboard' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                <span className="hidden sm:inline">My Offers</span>
                <span className="sm:hidden">Offers</span>
              </button>
              <button
                onClick={() => setView('seller')}
                className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded flex items-center justify-center gap-1 sm:gap-2 transition-colors text-xs sm:text-sm ${
                  view === 'seller' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                <Plus size={16} className="sm:w-[18px] sm:h-[18px]" />
                Sell
              </button>
              <button
                onClick={() => setView('sellerDashboard')}
                className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded transition-colors text-xs sm:text-sm ${
                  view === 'sellerDashboard' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                <span className="hidden sm:inline">Dashboard</span>
                <span className="sm:hidden">Dash</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
        {view === 'buyer' && (
          <div>
            <div className="mb-4 sm:mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by title or publisher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {filteredComics.map(comic => (
                <div key={comic.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <img src={comic.image} alt={comic.title} className="w-full h-48 sm:h-56 lg:h-64 object-cover" />
                  <div className="p-3 sm:p-4 space-y-2">
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 line-clamp-2">{comic.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600">{comic.publisher} #{comic.issueNumber}</p>
                    <div className="space-y-1">
                      <p className="text-sm sm:text-base font-semibold text-gray-900">₱{comic.askingPrice.toLocaleString()}</p>
                      {comic.currentBid && (
                        <p className="text-xs sm:text-sm font-medium text-orange-600">Current bid: ₱{comic.currentBid.toLocaleString()}</p>
                      )}
                    </div>
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      {comic.condition}
                    </span>
                    <button
                      onClick={() => handleShowDetails(comic)}
                      className="w-full mt-2 px-4 py-2.5 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors active:bg-blue-800"
                    >
                      More Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'buyerDashboard' && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">My Activity</h2>

            <div className="bg-white rounded-lg border border-gray-200">
              <div className="border-b border-gray-200">
                <div className="flex">
                  <button
                    onClick={() => setBuyerTab('offers')}
                    className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 font-medium text-sm sm:text-base ${
                      buyerTab === 'offers'
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-600'
                    }`}
                  >
                    Offers
                  </button>
                  <button
                    onClick={() => setBuyerTab('bought')}
                    className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 font-medium text-sm sm:text-base ${
                      buyerTab === 'bought'
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-600'
                    }`}
                  >
                    <span className="hidden sm:inline">Items Bought</span>
                    <span className="sm:hidden">Bought</span>
                  </button>
                </div>
              </div>

              <div className="p-3 sm:p-6">
                {buyerTab === 'offers' && (
                  <>
                    {/* Mobile Card View */}
                    <div className="sm:hidden space-y-3">
                      {offers.filter(o => o.buyerId === 'currentUser' || o.buyer === '@you').map(offer => (
                        <div key={offer.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-medium text-sm flex-1 pr-2">{offer.comicTitle}</h3>
                            <span className={`px-2 py-0.5 rounded text-xs whitespace-nowrap ${
                              offer.status === 'accepted' ? 'bg-green-100 text-green-800' :
                              offer.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {offer.status === 'accepted' ? 'Accepted' :
                               offer.status === 'rejected' ? 'Rejected' : 'Pending'}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                            <div>
                              <span className="text-gray-600">Offer:</span>
                              <span className="font-semibold ml-1">₱{offer.offerAmount.toLocaleString()}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Qty:</span>
                              <span className="ml-1">{offer.quantity}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Seller:</span>
                              <span className="ml-1">{offer.seller}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Date:</span>
                              <span className="ml-1">{offer.dateOffered}</span>
                            </div>
                          </div>
                          {offer.status === 'accepted' && (
                            <button
                              onClick={handleChatOnMessenger}
                              className="w-full flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                            >
                              <MessageCircle size={14} />
                              Chat
                            </button>
                          )}
                          {offer.status === 'pending' && (
                            <button className="w-full text-sm text-blue-600 py-2">
                              Edit Offer
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden sm:block overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200 text-left text-sm text-gray-600">
                            <th className="pb-3">Title</th>
                            <th className="pb-3">Qty</th>
                            <th className="pb-3">Your Offer</th>
                            <th className="pb-3">Date</th>
                            <th className="pb-3">Seller</th>
                            <th className="pb-3">Status</th>
                            <th className="pb-3">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {offers.filter(o => o.buyerId === 'currentUser' || o.buyer === '@you').map(offer => (
                            <tr key={offer.id} className="border-b border-gray-100">
                              <td className="py-3 font-medium">{offer.comicTitle}</td>
                              <td className="py-3">{offer.quantity}</td>
                              <td className="py-3">₱{offer.offerAmount.toLocaleString()}</td>
                              <td className="py-3 text-sm text-gray-600">{offer.dateOffered}</td>
                              <td className="py-3 text-sm">{offer.seller}</td>
                              <td className="py-3">
                                <span className={`px-2 py-1 rounded text-xs ${
                                  offer.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                  offer.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {offer.status === 'accepted' ? 'Accepted' :
                                   offer.status === 'rejected' ? 'Rejected' : 'Pending'}
                                </span>
                              </td>
                              <td className="py-3">
                                {offer.status === 'accepted' && (
                                  <button
                                    onClick={handleChatOnMessenger}
                                    className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                                  >
                                    <MessageCircle size={14} />
                                    Chat
                                  </button>
                                )}
                                {offer.status === 'pending' && (
                                  <button className="text-sm text-blue-600 hover:underline">
                                    Edit
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}

                {buyerTab === 'bought' && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-600">
                          <th className="pb-3">Title</th>
                          <th className="pb-3">Qty</th>
                          <th className="pb-3">Price Paid</th>
                          <th className="pb-3">Date</th>
                          <th className="pb-3">Seller</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockSoldItems.map(item => (
                          <tr key={item.id} className="border-b border-gray-100">
                            <td className="py-3 font-medium">{item.title}</td>
                            <td className="py-3">{item.quantity}</td>
                            <td className="py-3">₱{item.finalPrice.toLocaleString()}</td>
                            <td className="py-3 text-sm text-gray-600">{item.dateSold}</td>
                            <td className="py-3 text-sm">{item.buyer}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {view === 'sellerDashboard' && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Seller Dashboard</h2>

            <div className="bg-white rounded-lg border border-gray-200">
              <div className="border-b border-gray-200">
                <div className="flex">
                  <button
                    onClick={() => setSellerTab('listed')}
                    className={`flex-1 sm:flex-none px-3 sm:px-6 py-3 font-medium text-xs sm:text-base ${
                      sellerTab === 'listed'
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-600'
                    }`}
                  >
                    <span className="hidden sm:inline">Items Listed</span>
                    <span className="sm:hidden">Listed</span>
                  </button>
                  <button
                    onClick={() => setSellerTab('offers')}
                    className={`flex-1 sm:flex-none px-3 sm:px-6 py-3 font-medium text-xs sm:text-base ${
                      sellerTab === 'offers'
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-600'
                    }`}
                  >
                    Offers
                  </button>
                  <button
                    onClick={() => setSellerTab('sold')}
                    className={`flex-1 sm:flex-none px-3 sm:px-6 py-3 font-medium text-xs sm:text-base ${
                      sellerTab === 'sold'
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-600'
                    }`}
                  >
                    <span className="hidden sm:inline">Items Sold</span>
                    <span className="sm:hidden">Sold</span>
                  </button>
                </div>
              </div>

              <div className="p-3 sm:p-6">
                {sellerTab === 'listed' && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-600">
                          <th className="pb-3">Title</th>
                          <th className="pb-3">Qty</th>
                          <th className="pb-3">Asking Price</th>
                          <th className="pb-3">Date Listed</th>
                          <th className="pb-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comics.filter(c => c.seller === 'You').map(comic => (
                          <tr key={comic.id} className="border-b border-gray-100">
                            <td className="py-3 font-medium">{comic.title}</td>
                            <td className="py-3">{comic.quantity}</td>
                            <td className="py-3">₱{comic.askingPrice.toLocaleString()}</td>
                            <td className="py-3 text-sm text-gray-600">{comic.dateListed}</td>
                            <td className="py-3">
                              <span className={`px-2 py-1 rounded text-xs ${
                                comic.status === 'Active' ? 'bg-green-100 text-green-800' :
                                comic.status === 'Offer Pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {comic.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sellerTab === 'offers' && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-600">
                          <th className="pb-3">Title</th>
                          <th className="pb-3">Qty</th>
                          <th className="pb-3">Offer Amount</th>
                          <th className="pb-3">Date</th>
                          <th className="pb-3">Buyer</th>
                          <th className="pb-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {offers.map(offer => (
                          <tr key={offer.id} className="border-b border-gray-100">
                            <td className="py-3 font-medium">{offer.comicTitle}</td>
                            <td className="py-3">{offer.quantity}</td>
                            <td className="py-3">₱{offer.offerAmount.toLocaleString()}</td>
                            <td className="py-3 text-sm text-gray-600">{offer.dateOffered}</td>
                            <td className="py-3 text-sm">{offer.buyer}</td>
                            <td className="py-3">
                              {offer.status === 'pending' ? (
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleAcceptOffer(offer.id)}
                                    className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                                  >
                                    <Check size={14} />
                                    Accept
                                  </button>
                                  <button
                                    onClick={() => handleRejectOffer(offer.id)}
                                    className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                                  >
                                    <XCircle size={14} />
                                    Reject
                                  </button>
                                </div>
                              ) : (
                                <span className={`px-2 py-1 rounded text-xs ${
                                  offer.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {offer.status === 'accepted' ? 'Accepted' : 'Rejected'}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sellerTab === 'sold' && (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 text-left text-sm text-gray-600">
                          <th className="pb-3">Title</th>
                          <th className="pb-3">Qty</th>
                          <th className="pb-3">Final Price</th>
                          <th className="pb-3">Date Sold</th>
                          <th className="pb-3">Buyer</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockSoldItems.map(item => (
                          <tr key={item.id} className="border-b border-gray-100">
                            <td className="py-3 font-medium">{item.title}</td>
                            <td className="py-3">{item.quantity}</td>
                            <td className="py-3">₱{item.finalPrice.toLocaleString()}</td>
                            <td className="py-3 text-sm text-gray-600">{item.dateSold}</td>
                            <td className="py-3 text-sm">{item.buyer}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {view === 'seller' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">List Your Comic</h2>
              <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">Fill in the details below</p>

              <div className="space-y-4 sm:space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Comic Title
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="e.g., Amazing Spider-Man #300"
                      value={newComic.title}
                      onChange={(e) => setNewComic({ ...newComic, title: e.target.value })}
                      className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={handleTitleSearch}
                      className="px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800"
                    >
                      Search
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Publisher
                    </label>
                    <select
                      value={newComic.publisher}
                      onChange={(e) => setNewComic({ ...newComic, publisher: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                    >
                      <option value="">Select</option>
                      {publishers.map(pub => (
                        <option key={pub} value={pub}>{pub}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Issue
                    </label>
                    <input
                      type="text"
                      placeholder="300"
                      value={newComic.issueNumber}
                      onChange={(e) => setNewComic({ ...newComic, issueNumber: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Condition
                    </label>
                    <select
                      value={newComic.condition}
                      onChange={(e) => setNewComic({ ...newComic, condition: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {conditions.map(cond => (
                        <option key={cond} value={cond}>{cond}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Market Value
                    </label>
                    <input
                      type="number"
                      placeholder="12500"
                      value={newComic.marketPrice}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Asking Price
                    </label>
                    <input
                      type="number"
                      placeholder="11000"
                      value={newComic.askingPrice}
                      onChange={(e) => setNewComic({ ...newComic, askingPrice: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={newComic.quantity}
                      onChange={(e) => setNewComic({ ...newComic, quantity: parseInt(e.target.value) || 1 })}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Comic Photo
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center">
                    {newComic.image ? (
                      <div className="relative">
                        <img src={newComic.image} alt="Preview" className="max-h-48 sm:max-h-64 mx-auto rounded" />
                        <button
                          onClick={() => setNewComic({ ...newComic, image: null })}
                          className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 active:bg-red-700"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="mx-auto mb-2 text-gray-400" size={36} />
                        <input
                          type="file"
                          accept="image/*"
                          capture="environment"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="imageUpload"
                        />
                        <label
                          htmlFor="imageUpload"
                          className="cursor-pointer text-blue-600 hover:text-blue-700 font-medium text-sm sm:text-base"
                        >
                          Take Photo or Upload
                        </label>
                        <p className="text-xs text-gray-500 mt-2">JPG, PNG up to 5MB</p>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleAddComic}
                  className="w-full px-6 py-3 text-sm sm:text-base bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 active:bg-blue-800 transition-colors"
                >
                  List Comic for Sale
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {showDetailsModal && selectedComic && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-lg max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex justify-between items-start">
              <div className="flex-1 pr-4">
                <h3 className="text-lg sm:text-2xl font-bold line-clamp-2">{selectedComic.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">{selectedComic.publisher} #{selectedComic.issueNumber}</p>
              </div>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-gray-400 hover:text-gray-600 active:text-gray-800 p-1"
              >
                <X size={20} className="sm:w-6 sm:h-6" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <img
                  src={selectedComic.image}
                  alt={selectedComic.title}
                  className="w-full rounded-lg border border-gray-200"
                />
                <div className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-1 gap-3">
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">Condition</p>
                      <p className="text-sm sm:text-lg font-semibold">{selectedComic.condition}</p>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">Seller</p>
                      <p className="text-sm sm:text-lg font-semibold">{selectedComic.seller}</p>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">Market Value</p>
                      <p className="text-sm sm:text-lg font-semibold">₱{selectedComic.marketPrice.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="border-t pt-3 sm:pt-4">
                    <p className="text-xs sm:text-sm text-gray-600">Asking Price</p>
                    <p className="text-2xl sm:text-3xl font-bold text-blue-600">₱{selectedComic.askingPrice.toLocaleString()}</p>
                  </div>
                  {selectedComic.currentBid && (
                    <div className="bg-orange-50 p-3 rounded-lg">
                      <p className="text-xs sm:text-sm text-orange-900 font-medium">Current Highest Bid</p>
                      <p className="text-xl sm:text-2xl font-bold text-orange-600">₱{selectedComic.currentBid.toLocaleString()}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t pt-4 sm:pt-6 space-y-3 sm:space-y-4">
                <h4 className="font-bold text-base sm:text-lg">Place Your Best Offer</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Offer Amount (PHP)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-base sm:text-lg">₱</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      value={offerAmount}
                      onChange={(e) => setOfferAmount(e.target.value)}
                      placeholder={selectedComic.askingPrice.toString()}
                      className="w-full pl-8 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-lg font-bold"
                    />
                  </div>
                  {selectedComic.currentBid && (
                    <p className="text-xs text-gray-500 mt-1">
                      Your offer should be higher than current bid of ₱{selectedComic.currentBid.toLocaleString()}
                    </p>
                  )}
                </div>

                <div className="bg-blue-50 p-3 sm:p-4 rounded-lg">
                  <p className="text-xs sm:text-sm font-medium text-blue-900 mb-2">How it works:</p>
                  <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
                    <li>Submit your offer (no payment yet)</li>
                    <li>Seller reviews and accepts/rejects your offer</li>
                    <li>If accepted, seller's GCash QR code is shared</li>
                    <li>You pay and upload proof of payment</li>
                    <li>Seller confirms and ships the item</li>
                  </ol>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <button
                    onClick={handleChatOnMessenger}
                    className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 active:bg-blue-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} className="sm:w-5 sm:h-5" />
                    Chat with Seller
                  </button>
                  <button
                    onClick={handleSubmitOffer}
                    className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 active:bg-blue-800 transition-colors"
                  >
                    Submit Offer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
