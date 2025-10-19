function Home() {
    return (
        <>
            <section className='hero-section text-center py-5 mb-5'>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <h1 className="display-4 fw-bold mb-4">Organize Your Digital Life</h1>
                            <p className="lead mb-4">Save, organize, and access your bookmarks from anywhere. Never lose an important link again.</p>
                            { false ?
                                <div className="d-flex gap-3 justify-content-center">
                                    <a href="#" className="btn btn-primary btn-lg">
                                        <i class="bi bi-plus-circle"></i> Add Bookmark
                                    </a>
                                    <a href="#" className="btn btn-outline-primary btn-lg">
                                        View My Bookmarks
                                    </a>
                                </div>
                            :
                                <div className="d-flex gap-3 justify-content-center">
                                    <a href="#" className="btn btn-primary btn-lg">
                                        Get Started Free
                                    </a>
                                    <a href="#" className="btn btn-outline-primary btn-lg">
                                        Sign In
                                    </a>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            </section>

            <section className="features-section py-5 bg-white">
                <div className="container">
                    <div className="row text-center mb-5">
                        <div className="col">
                            <h2 className="display-5 fw-bold">Powerful Features</h2>
                            <p className="lead">Everything you need to manage your bookmarks effectively</p>
                        </div>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card border-0 text-center h-100">
                                <div className="card-body">
                                    <div className="feature-icon mx-auto mb-3">
                                        🔖
                                    </div>
                                    <h4>Save Instantly</h4>
                                    <p>Quickly save bookmarks with our browser extension or manual entry.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card border-0 text-center h-100">
                                <div className="card-body">
                                    <div className="feature-icon mx-auto mb-3">
                                        🏷️
                                    </div>
                                    <h4>Smart Tagging</h4>
                                    <p>Organize with tags and categories for easy retrieval.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card border-0 text-center h-100">
                                <div className="card-body">
                                    <div className="feature-icon mx-auto mb-3">
                                        🔍
                                    </div>
                                    <h4>Powerful Search</h4>
                                    <p>Find exactly what you need with our advanced search capabilities.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section py-5 bg-light">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-md-3 mb-4">
                            <h3 className="display-4 fw-bold text-primary">1K+</h3>
                            <p className="lead">Active Users</p>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h3 className="display-4 fw-bold text-success">50K+</h3>
                            <p className="lead">Bookmarks Saved</p>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h3 className="display-4 fw-bold text-info">10K+</h3>
                            <p className="lead">Tags Created</p>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h3 className="display-4 fw-bold text-warning">99%</h3>
                            <p className="lead">Satisfaction Rate</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;