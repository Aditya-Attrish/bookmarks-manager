import React from 'react'
import { Row, Col, Card, Form, InputGroup, Dropdown } from 'react-bootstrap';
import { Search, SortDown, Filter } from 'react-bootstrap-icons'
import { useBookmarks } from '../../contexts/BookmarkContext';

function SearchBar() {
    const { searchTerm, setSearchTerm, categories, selectedCategory, sortBy, setSortBy, setSelectedCategory } = useBookmarks();

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    }
    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
    }
    const handleSortChange = (sortOption) => {
        setSortBy(sortOption);
    }
    return (
        <div className="search-container">
            <Row className="mb-3">
                <Col xs={12}>
                    <h5 className="mb-0">Search & Filter</h5>
                    <Card className="mt-1 shadow-sm border-0">
                        <Card.Body className="p-3" >
                            <Row className="g-3">
                            <Col md={4}>
                                <InputGroup>
                                    <Form.Control
                                        type="text"
                                        placeholder="Search bookmarks..."
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                    <InputGroup.Text>
                                        <Search />
                                    </InputGroup.Text>
                                </InputGroup>
                            </Col>
                            <Col md={3}>
                                <Dropdown>
                                    <Dropdown.Toggle variant="outline-secondary" className="w-100">
                                        <Filter className="me-1" />
                                        {selectedCategory === 'all' ? 'All Categories' : selectedCategory}
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item
                                            active={selectedCategory === 'all'}
                                            onClick={() => handleCategoryChange('all')}
                                        >
                                            All Categories
                                        </Dropdown.Item>
                                        {categories.map(category => (
                                            <Dropdown.Item
                                                key={category.id}
                                                active={selectedCategory === category.name}
                                                onClick={() => handleCategoryChange(category.name)}
                                                className="z-3"
                                            >
                                                {category.name}
                                            </Dropdown.Item>
                                        ))}
                                    </Dropdown.Menu>
                                </Dropdown>
                            </Col>
                            <Col md={3}>
                                <Dropdown>
                                    <Dropdown.Toggle variant="outline-secondary" className="w-100">
                                        <SortDown className="me-1" />
                                        Sort by {sortBy}
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <Dropdown.Item
                                            active={sortBy === 'dateAdded'}
                                            onClick={() => handleSortChange('dateAdded')}
                                        >
                                            Date Added
                                        </Dropdown.Item>
                                        <Dropdown.Item
                                            active={sortBy === 'title'}
                                            onClick={() => handleSortChange('title')}
                                        >
                                            Title
                                        </Dropdown.Item>
                                        <Dropdown.Item
                                            active={sortBy === 'url'}
                                            onClick={() => handleSortChange('url')}
                                        >
                                            URL
                                        </Dropdown.Item>
                                        <Dropdown.Item
                                            active={sortBy === 'category'}
                                            onClick={() => handleSortChange('category')}
                                        >
                                            Category
                                        </Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    )
}

export default SearchBar