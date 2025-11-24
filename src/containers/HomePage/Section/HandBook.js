import React, { Component } from 'react';

import { connect } from 'react-redux';

import { FormattedMessage } from 'react-intl';
import Slider from 'react-slick';


import specialtyImg from "../../../assets/specialty/co-xuong-khop.jpg"

class HandBook extends Component {


    render() {
        return (
           <div className='section-share section-handbook'>
                <div className='section-container'>
                    <div className='section-header'>
                        <span className='title-section'>Cẩm nang</span>
                        <button className='btn-section'>Xem thêm</button>
                    </div>
                    <div className='section-body'>
                    <Slider {...this.props.settings}>
                        <div className='section-customize'>
                            <div className='bg-image section-handbook'/> 
                            <div>7 bệnh viện, phòng khám uy tín về Phổi - Hô hấp ở TPHCM</div>
                        </div>
                        <div className='section-customize'>
                            <div className='bg-image section-handbook3'/> 
                            <div>Top 7 Bệnh viện, Phòng khám tuyến giáp uy tín tại Hà Nội</div>
                        </div>
                        <div className='section-customize'>
                            <div className='bg-image section-handbook2'/> 
                            <div>7 bác sĩ chữa Hen suyễn giỏi tại TP.HCM</div>
                        </div>
                        <div className='section-customize'>
                            <div className='bg-image section-handbook1'/> 
                            <div>7 địa chỉ khám chữa bệnh Hen tốt ở TP.HCM</div>
                        </div>
                    </Slider>
                    </div>
                   
                </div>
            
            </div>
        );
    }

}

const mapStateToProps = state => {
    return {
        isLoggedIn: state.user.isLoggedIn,
        language : state.app.language,
    };
};

const mapDispatchToProps = dispatch => {
    return {
       
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(HandBook);
